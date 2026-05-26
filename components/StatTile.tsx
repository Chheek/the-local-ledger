interface Props {
  label: string
  value: string | number
  sub?: string
}

export default function StatTile({ label, value, sub }: Props) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <p className="text-xs font-medium text-[#666] uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-[#1a5276] mt-1 leading-tight">{value}</p>
      {sub && <p className="text-xs text-[#666] mt-0.5">{sub}</p>}
    </div>
  )
}
