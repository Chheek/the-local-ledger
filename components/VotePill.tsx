import { voteColor } from '@/lib/utils'

interface Props {
  name: string
  ward: string
  vote: string
}

export default function VotePill({ name, ward, vote }: Props) {
  const colors = voteColor(vote)

  return (
    <span
      className={`inline-flex flex-col items-start px-2.5 py-1.5 rounded border text-xs font-medium ${colors.bg} ${colors.text} ${colors.border}`}
      title={`${name} (${ward}): ${vote}`}
    >
      <span>{name}</span>
      <span className="font-normal opacity-70">{ward}</span>
    </span>
  )
}
