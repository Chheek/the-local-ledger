import type {
  Councillor,
  CouncillorProfile,
  Resolution,
  Vote,
  SpendingData,
  HealthData,
  NewsItem,
} from './types'

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://nbwatchdog2.pythonanywhere.com'

const REVALIDATE = 86400

async function apiFetch<T>(path: string): Promise<T> {
  const url = `${API_BASE}/api${path}`
  const res = await fetch(url, { next: { revalidate: REVALIDATE } })
  if (!res.ok) throw new Error(`API error ${res.status} for ${url}`)
  const json = await res.json()
  if (json.status !== 'ok') throw new Error(`API returned status: ${json.status}`)
  return json.data as T
}

export async function fetchHealth(): Promise<HealthData> {
  return apiFetch<HealthData>('/health')
}

export async function fetchCouncillors(): Promise<Councillor[]> {
  return apiFetch<Councillor[]>('/councillors')
}

export async function fetchCouncillorProfile(name: string): Promise<CouncillorProfile> {
  return apiFetch<CouncillorProfile>(`/councillor/${encodeURIComponent(name)}/voting-record`)
}

export async function fetchAllResolutions(): Promise<Resolution[]> {
  const PER_PAGE = 200
  const first = await fetch(`${API_BASE}/api/resolutions?per_page=${PER_PAGE}&page=1`, {
    next: { revalidate: REVALIDATE },
  })
  if (!first.ok) throw new Error(`API error ${first.status}`)
  const firstJson = await first.json()
  const results: Resolution[] = firstJson.data as Resolution[]

  if (firstJson.count === PER_PAGE) {
    let page = 2
    while (true) {
      const next = await fetch(
        `${API_BASE}/api/resolutions?per_page=${PER_PAGE}&page=${page}`,
        { next: { revalidate: REVALIDATE } }
      )
      if (!next.ok) break
      const nextJson = await next.json()
      results.push(...(nextJson.data as Resolution[]))
      if (nextJson.count < PER_PAGE) break
      page++
    }
  }

  return results
}

export async function fetchResolutionBySlug(slug: string): Promise<Resolution | null> {
  const lastHyphen = slug.lastIndexOf('-')
  const resolutionNumber =
    lastHyphen === -1
      ? slug
      : slug.substring(0, lastHyphen) + '/' + slug.substring(lastHyphen + 1)

  const all = await fetchAllResolutions()
  return all.find((r) => r.resolution_number === resolutionNumber) ?? null
}

export async function fetchVotesForResolution(resolutionId: number): Promise<Vote[]> {
  return apiFetch<Vote[]>(`/votes?resolution_id=${resolutionId}`)
}

export async function fetchSpending(): Promise<SpendingData> {
  return apiFetch<SpendingData>('/spending')
}

export async function fetchNews(): Promise<NewsItem[]> {
  return apiFetch<NewsItem[]>('/news')
}

export async function fetchRecentResolutions(count = 10): Promise<Resolution[]> {
  const res = await fetch(
    `${API_BASE}/api/resolutions?per_page=${count}&page=1`,
    { next: { revalidate: REVALIDATE } }
  )
  if (!res.ok) throw new Error(`API error ${res.status}`)
  const json = await res.json()
  return json.data as Resolution[]
}
