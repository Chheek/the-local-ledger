import { outcomeColor, outcomeLabel } from '@/lib/utils'

interface Props {
  outcome: string
  forCount?: number
  againstCount?: number
  size?: 'sm' | 'md'
}

export default function OutcomeBadge({ outcome, forCount, againstCount, size = 'md' }: Props) {
  const colors = outcomeColor(outcome)
  const label = outcomeLabel(outcome)
  const hasVoteSplit =
    forCount !== undefined && againstCount !== undefined && againstCount > 0

  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium border ${padding} ${colors.bg} ${colors.text} ${colors.border}`}
    >
      {label}
      {hasVoteSplit && (
        <span className="font-normal opacity-80">
          {forCount}–{againstCount}
        </span>
      )}
    </span>
  )
}
