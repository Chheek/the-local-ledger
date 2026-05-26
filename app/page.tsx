import Link from 'next/link'
import StatTile from '@/components/StatTile'
import ResolutionCard from '@/components/ResolutionCard'
import { fetchHealth, fetchRecentResolutions, fetchSpending } from '@/lib/api'
import { formatDate, formatCurrencyFull } from '@/lib/utils'

export const metadata = {
  title: 'The Local Ledger — Northern Beaches Council',
  description:
    'A factual record of Northern Beaches Council resolutions, votes and spending.',
}

export default async function HomePage() {
  const [health, recentResolutions, spending] = await Promise.all([
    fetchHealth().catch(() => null),
    fetchRecentResolutions(10).catch(() => []),
    fetchSpending().catch(() => null),
  ])

  const counts = health?.table_counts
  const lastResolution = recentResolutions[0]
  const lastMeetingDate = lastResolution?.meeting_date

  const currentYear = String(new Date().getFullYear())
  const ytdTenders = spending?.tender_awards.filter((t) =>
    t.meeting_date?.startsWith(currentYear)
  ) ?? []
  const ytdTotal = ytdTenders.reduce((sum, t) => sum + (t.amount ?? 0), 0)

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      {/* Masthead */}
      <section className="mb-10 pb-8 border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1a5276] mb-2">
          The Local Ledger
        </h1>
        <p className="text-lg text-[#666] max-w-2xl">
          A factual record of Northern Beaches Council resolutions, votes and spending.
        </p>
      </section>

      {/* Metric tiles */}
      <section className="mb-10" aria-label="Key statistics">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatTile
            label="Last meeting"
            value={lastMeetingDate ? formatDate(lastMeetingDate) : '—'}
          />
          <StatTile
            label="Resolutions tracked"
            value={counts?.resolutions ?? '—'}
          />
          <StatTile
            label="Tenders awarded YTD"
            value={ytdTotal > 0 ? formatCurrencyFull(ytdTotal) : '—'}
            sub={ytdTenders.length > 0 ? `${ytdTenders.length} contracts` : undefined}
          />
          <StatTile
            label="Meetings tracked"
            value={counts?.meetings ?? '—'}
          />
        </div>
      </section>

      {/* Recent resolutions */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-semibold text-[#1a1a1a]">Recent resolutions</h2>
          <Link
            href="/resolutions"
            className="text-sm text-[#1a5276] hover:underline font-medium"
          >
            View all {counts?.resolutions ?? ''} resolutions
          </Link>
        </div>
        {recentResolutions.length === 0 ? (
          <p className="text-[#666] text-sm py-6">
            Could not load resolutions. Please try again later.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {recentResolutions.map((resolution) => (
              <ResolutionCard key={resolution.id} resolution={resolution} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
