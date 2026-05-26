import Link from 'next/link'
import OutcomeBadge from './OutcomeBadge'
import { formatShortDate, resolutionNumberToSlug, inferCategory } from '@/lib/utils'
import type { Resolution } from '@/lib/types'

interface Props {
  resolution: Resolution
}

const CATEGORY_COLORS: Record<string, string> = {
  Tender: 'bg-amber-50 text-amber-800 border-amber-200',
  Budget: 'bg-blue-50 text-blue-800 border-blue-200',
  Policy: 'bg-purple-50 text-purple-800 border-purple-200',
  'Notice of Motion': 'bg-orange-50 text-orange-800 border-orange-200',
}

export default function ResolutionCard({ resolution }: Props) {
  const slug = resolutionNumberToSlug(resolution.resolution_number)
  const category =
    resolution.category ?? inferCategory(resolution.item_title, resolution.motion_text)

  return (
    <article className="border border-gray-200 rounded-lg p-4 hover:border-[#1a5276] hover:shadow-sm transition-all bg-white">
      <Link href={`/resolution/${slug}`} className="no-underline group block">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-[#1a5276]">
              {resolution.resolution_number}
            </span>
            <span className="text-xs text-[#666]">{formatShortDate(resolution.meeting_date)}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <OutcomeBadge
              outcome={resolution.outcome}
              forCount={resolution.for_count}
              againstCount={resolution.against_count}
              size="sm"
            />
            {category && (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
                  CATEGORY_COLORS[category] ?? 'bg-gray-50 text-gray-700 border-gray-200'
                }`}
              >
                {category}
              </span>
            )}
          </div>
        </div>
        <h3 className="text-sm font-medium text-[#1a1a1a] group-hover:text-[#1a5276] transition-colors leading-snug capitalize-first">
          {resolution.item_title}
        </h3>
      </Link>
    </article>
  )
}
