import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fetchCouncillors, fetchCouncillorProfile } from '@/lib/api'
import { toSlug, formatPercentage } from '@/lib/utils'
import StatTile from '@/components/StatTile'
import VoteHistoryTable from '@/components/VoteHistoryTable'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const councillors = await fetchCouncillors().catch(() => [])
  return councillors.map((c) => ({ slug: toSlug(c.name) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const councillors = await fetchCouncillors().catch(() => [])
  const c = councillors.find((c) => toSlug(c.name) === params.slug)
  if (!c) return { title: 'Councillor not found' }
  return {
    title: `${c.name} — ${c.ward} Ward`,
    description: `Voting record for ${c.name}, ${c.role}, ${c.ward} Ward.`,
  }
}

export default async function CouncillorPage({ params }: Props) {
  const councillors = await fetchCouncillors().catch(() => [])
  const councillor = councillors.find((c) => toSlug(c.name) === params.slug)

  if (!councillor) notFound()

  const profile = await fetchCouncillorProfile(councillor.name).catch(() => null)

  const stats = profile?.stats
  const votes = profile?.votes ?? []

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-[#666]" aria-label="Breadcrumb">
        <Link href="/councillors" className="hover:underline">
          Councillors
        </Link>
        <span className="mx-2" aria-hidden>›</span>
        <span>{councillor.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-1">
          {councillor.name}
        </h1>
        <p className="text-[#666]">
          {councillor.ward} Ward
          {councillor.role !== 'Councillor' && (
            <span className="ml-2 text-sm font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
              {councillor.role}
            </span>
          )}
        </p>
      </div>

      {/* Stats */}
      <section className="mb-8" aria-label="Voting statistics">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatTile label="Total votes" value={stats?.total_votes ?? councillor.total_votes} />
          <StatTile label="For" value={stats?.for_votes ?? councillor.for_votes} />
          <StatTile label="Against" value={stats?.against_votes ?? councillor.against_votes} />
          <StatTile
            label="Absent / abstain"
            value={(stats?.absent_votes ?? councillor.absent_votes) + (stats?.abstain_votes ?? councillor.abstain_votes)}
          />
          <StatTile
            label="Attendance"
            value={formatPercentage(stats?.attendance_rate ?? councillor.attendance_rate)}
          />
          <StatTile
            label="Agreement rate"
            value={stats?.agreement_rate ? formatPercentage(stats.agreement_rate) : '—'}
            sub="voted with majority"
          />
        </div>
      </section>

      {/* Vote history */}
      <section>
        <h2 className="text-lg font-semibold text-[#1a1a1a] mb-4">
          Voting history ({votes.length} votes)
        </h2>
        {votes.length === 0 ? (
          <p className="text-[#666] text-sm">No voting record available.</p>
        ) : (
          <VoteHistoryTable votes={votes} />
        )}
      </section>
    </div>
  )
}
