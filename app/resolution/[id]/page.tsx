import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import OutcomeBadge from '@/components/OutcomeBadge'
import VotePill from '@/components/VotePill'
import StatTile from '@/components/StatTile'
import { fetchAllResolutions, fetchResolutionBySlug, fetchVotesForResolution } from '@/lib/api'
import { formatDate, resolutionNumberToSlug, inferCategory } from '@/lib/utils'
import type { Vote } from '@/lib/types'
import MotionCollapsible from '@/components/MotionCollapsible'
import PermalinkButton from '@/components/PermalinkButton'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  const resolutions = await fetchAllResolutions().catch(() => [])
  return resolutions.map((r) => ({
    id: resolutionNumberToSlug(r.resolution_number),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolution = await fetchResolutionBySlug(params.id)
  if (!resolution) return { title: 'Resolution not found' }
  return {
    title: `${resolution.resolution_number} — ${resolution.item_title.slice(0, 60)}`,
    description: `Resolution ${resolution.resolution_number} from ${formatDate(resolution.meeting_date)}. ${resolution.outcome}.`,
  }
}

export default async function ResolutionPage({ params }: Props) {
  const resolution = await fetchResolutionBySlug(params.id)
  if (!resolution) notFound()

  const votes = await fetchVotesForResolution(resolution.id).catch(() => [] as Vote[])

  const API_BASE =
    process.env.NEXT_PUBLIC_API_URL ?? 'https://nbwatchdog2.pythonanywhere.com'

  const category =
    resolution.category ?? inferCategory(resolution.item_title, resolution.motion_text)

  const sortedVotes = [...votes].sort((a, b) => {
    const order: Record<string, number> = { For: 0, Against: 1, Abstain: 2, Absent: 3 }
    const ao = order[a.vote] ?? 99
    const bo = order[b.vote] ?? 99
    if (ao !== bo) return ao - bo
    return a.councillor_name.localeCompare(b.councillor_name)
  })

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-[#666]" aria-label="Breadcrumb">
        <Link href="/resolutions" className="hover:underline">
          Resolutions
        </Link>
        <span className="mx-2" aria-hidden="true">›</span>
        <span>{resolution.resolution_number}</span>
      </nav>

      {/* Meeting meta */}
      <p className="text-sm text-[#666] mb-1">
        {resolution.meeting_type} &middot; {formatDate(resolution.meeting_date)}
        {resolution.item_number && ` · Item ${resolution.item_number}`}
      </p>

      {/* Resolution number as h1 */}
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1a5276] font-mono mb-2">
        {resolution.resolution_number}
      </h1>
      <p className="text-lg text-[#1a1a1a] mb-4 leading-snug">{resolution.item_title}</p>

      {/* Status badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <OutcomeBadge
          outcome={resolution.outcome}
          forCount={resolution.for_count}
          againstCount={resolution.against_count}
        />
        {category && (
          <span className="px-2.5 py-1 rounded-full border text-sm font-medium bg-amber-50 text-amber-800 border-amber-200">
            {category}
          </span>
        )}
        {resolution.location && (
          <span className="px-2.5 py-1 rounded-full border text-sm bg-gray-50 text-gray-700 border-gray-200">
            {resolution.location}
          </span>
        )}
      </div>

      {/* Plain-language summary */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-[#1a1a1a] mb-2">Summary</h2>
        {resolution.summary ? (
          <blockquote className="border-l-4 border-[#1a5276] pl-4 py-1">
            <p className="italic text-[#444] leading-relaxed">{resolution.summary}</p>
          </blockquote>
        ) : (
          <blockquote className="border-l-4 border-gray-300 pl-4 py-1">
            <p className="italic text-[#666] leading-relaxed">Summary pending review.</p>
          </blockquote>
        )}
      </section>

      {/* Original motion text */}
      <section className="mb-6">
        <MotionCollapsible motionText={resolution.motion_text} />
      </section>

      {/* Conflicts of interest */}
      {resolution.conflict_notes && (
        <section className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h2 className="text-sm font-semibold text-yellow-900 mb-1">
            Declared conflicts of interest
          </h2>
          <p className="text-sm text-yellow-800">{resolution.conflict_notes}</p>
        </section>
      )}

      {/* Vote stats */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-[#1a1a1a] mb-3">Vote summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatTile label="For" value={resolution.for_count} />
          <StatTile label="Against" value={resolution.against_count} />
          <StatTile
            label="Absent / abstain"
            value={
              resolution.absent_count ??
              Math.max(0, resolution.total_votes - resolution.for_count - resolution.against_count)
            }
          />
          <div className="border border-gray-200 rounded-lg p-4 bg-white">
            <p className="text-xs font-medium text-[#666] uppercase tracking-wide">Mover</p>
            <p className="text-sm font-semibold text-[#1a5276] mt-1">
              {resolution.mover_name}
            </p>
            {resolution.seconder_name && (
              <>
                <p className="text-xs font-medium text-[#666] uppercase tracking-wide mt-2">
                  Seconder
                </p>
                <p className="text-sm font-semibold text-[#1a5276] mt-1">
                  {resolution.seconder_name}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Votes by councillor */}
      {sortedVotes.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-semibold text-[#1a1a1a] mb-3">Votes by councillor</h2>
          <div className="flex flex-wrap gap-2">
            {sortedVotes.map((vote) => (
              <Link
                key={vote.id}
                href={`/councillor/${vote.councillor_name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '')}`}
                className="no-underline"
              >
                <VotePill
                  name={vote.councillor_name}
                  ward={vote.ward}
                  vote={vote.vote}
                />
              </Link>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-xs text-[#666]">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-green-200 inline-block" aria-hidden="true" /> For
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-red-200 inline-block" aria-hidden="true" /> Against
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-gray-200 inline-block" aria-hidden="true" /> Absent / Abstain
            </span>
          </div>
        </section>
      )}

      {/* Footer links */}
      <footer className="border-t border-gray-200 pt-6 flex flex-wrap gap-4 text-sm">
        {resolution.pdf_url && (
          <a
            href={resolution.pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1a5276] hover:underline flex items-center gap-1"
          >
            Source PDF
            <ExternalIcon />
          </a>
        )}
        <PermalinkButton />
        <a
          href={`${API_BASE}/api/resolutions?id=${resolution.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1a5276] hover:underline flex items-center gap-1"
        >
          JSON export
          <ExternalIcon />
        </a>
      </footer>
    </div>
  )
}

function ExternalIcon() {
  return (
    <svg
      className="w-3 h-3"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 10L10 2M10 2H5M10 2V7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
