'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { formatShortDate, resolutionNumberToSlug, outcomeColor, voteColor } from '@/lib/utils'
import type { CouncillorVoteRecord } from '@/lib/types'

interface Props {
  votes: CouncillorVoteRecord[]
}

type SortKey = 'date' | 'resolution' | 'vote' | 'outcome' | 'majority'

export default function VoteHistoryTable({ votes }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sorted = useMemo(() => {
    return [...votes].sort((a, b) => {
      let cmp = 0
      switch (sortKey) {
        case 'date':
          cmp = a.meeting_date.localeCompare(b.meeting_date)
          break
        case 'resolution':
          cmp = a.resolution_number.localeCompare(b.resolution_number)
          break
        case 'vote':
          cmp = a.vote.localeCompare(b.vote)
          break
        case 'outcome':
          cmp = a.outcome.localeCompare(b.outcome)
          break
        case 'majority':
          cmp = (a.voted_with_majority ? 1 : 0) - (b.voted_with_majority ? 1 : 0)
          break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [votes, sortKey, sortDir])

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <SortHeader label="Date" col="date" current={sortKey} dir={sortDir} onSort={handleSort} />
            <SortHeader label="Resolution" col="resolution" current={sortKey} dir={sortDir} onSort={handleSort} />
            <th className="px-4 py-3 text-left font-medium text-[#1a1a1a] text-xs uppercase tracking-wide">
              Item
            </th>
            <SortHeader label="Vote" col="vote" current={sortKey} dir={sortDir} onSort={handleSort} />
            <SortHeader label="Outcome" col="outcome" current={sortKey} dir={sortDir} onSort={handleSort} />
            <SortHeader label="With majority" col="majority" current={sortKey} dir={sortDir} onSort={handleSort} />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sorted.map((v) => {
            const slug = resolutionNumberToSlug(v.resolution_number)
            const vColors = voteColor(v.vote)
            const oColors = outcomeColor(v.outcome)
            return (
              <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-[#666] whitespace-nowrap">
                  {formatShortDate(v.meeting_date)}
                </td>
                <td className="px-4 py-3 font-mono text-xs">
                  <Link href={`/resolution/${slug}`} className="text-[#1a5276] hover:underline">
                    {v.resolution_number}
                  </Link>
                </td>
                <td className="px-4 py-3 text-[#1a1a1a] max-w-xs">
                  <span className="line-clamp-2">{v.item_title}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${vColors.bg} ${vColors.text} border ${vColors.border}`}>
                    {v.vote}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${oColors.bg} ${oColors.text} border ${oColors.border}`}>
                    {v.outcome}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  {v.voted_with_majority ? (
                    <span className="text-green-700" title="Voted with majority">Yes</span>
                  ) : (
                    <span className="text-red-700" title="Voted against majority">No</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function SortHeader({
  label,
  col,
  current,
  dir,
  onSort,
}: {
  label: string
  col: SortKey
  current: SortKey
  dir: 'asc' | 'desc'
  onSort: (col: SortKey) => void
}) {
  const active = current === col
  return (
    <th className="px-4 py-3 text-left">
      <button
        onClick={() => onSort(col)}
        className={`flex items-center gap-1 text-xs uppercase tracking-wide font-medium hover:text-[#1a5276] transition-colors ${
          active ? 'text-[#1a5276]' : 'text-[#1a1a1a]'
        }`}
      >
        {label}
        <span className="text-[#666]">{active ? (dir === 'asc' ? '↑' : '↓') : '⇅'}</span>
      </button>
    </th>
  )
}
