import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchCouncillors } from '@/lib/api'
import { toSlug, formatPercentage } from '@/lib/utils'
import type { Councillor } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Councillors',
  description: 'All 15 Northern Beaches councillors — voting records and attendance.',
}

const WARD_ORDER = ['Manly', 'Curl Curl', 'Frenchs Forest', 'Narrabeen', 'Pittwater']

export default async function CouncillorsPage() {
  const councillors = await fetchCouncillors().catch(() => [] as Councillor[])

  const byWard = WARD_ORDER.reduce<Record<string, Councillor[]>>((acc, ward) => {
    acc[ward] = councillors.filter((c) => c.ward === ward)
    return acc
  }, {})

  const otherWards = councillors.filter((c) => !WARD_ORDER.includes(c.ward))
  if (otherWards.length > 0) {
    byWard['Other'] = otherWards
  }

  const allWards = Object.keys(byWard).filter((w) => byWard[w].length > 0)

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a5276] mb-2">Councillors</h1>
        <p className="text-[#666]">
          15 councillors across 5 wards. Click a councillor to see their full voting record.
        </p>
      </div>

      {councillors.length === 0 ? (
        <p className="text-[#666]">Could not load councillors. Please try again later.</p>
      ) : (
        <div className="space-y-10">
          {allWards.map((ward) => (
            <section key={ward}>
              <h2 className="text-lg font-semibold text-[#1a1a1a] mb-4 pb-2 border-b border-gray-200">
                {ward} Ward
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {byWard[ward]
                  .sort((a, b) => {
                    const order: Record<string, number> = {
                      Mayor: 0,
                      'Deputy Mayor': 1,
                      Councillor: 2,
                    }
                    return (order[a.role] ?? 3) - (order[b.role] ?? 3)
                  })
                  .map((c) => (
                    <CouncillorCard key={c.id} councillor={c} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function CouncillorCard({ councillor }: { councillor: Councillor }) {
  const slug = toSlug(councillor.name)
  const attendanceDisplay = formatPercentage(councillor.attendance_rate)

  return (
    <article className="border border-gray-200 rounded-lg p-4 hover:border-[#1a5276] hover:shadow-sm transition-all bg-white">
      <Link href={`/councillor/${slug}`} className="no-underline group block">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-[#1a1a1a] group-hover:text-[#1a5276] transition-colors">
              {councillor.name}
            </h3>
            <p className="text-sm text-[#666]">{councillor.ward} Ward</p>
          </div>
          {councillor.role !== 'Councillor' && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
              {councillor.role}
            </span>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3 text-center">
          <div>
            <p className="text-lg font-bold text-[#1a5276]">{councillor.total_votes}</p>
            <p className="text-xs text-[#666]">Votes cast</p>
          </div>
          <div>
            <p className="text-lg font-bold text-[#1a5276]">{attendanceDisplay}</p>
            <p className="text-xs text-[#666]">Attendance</p>
          </div>
          <div>
            <p className="text-lg font-bold text-[#1a5276]">
              {councillor.for_votes}
            </p>
            <p className="text-xs text-[#666]">For votes</p>
          </div>
        </div>
      </Link>
    </article>
  )
}
