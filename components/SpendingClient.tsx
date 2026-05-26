'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { formatShortDate, formatCurrencyFull, resolutionNumberToSlug } from '@/lib/utils'
import type { TenderAward, SpendingMention } from '@/lib/types'

interface UnifiedRow {
  id: string
  date: string
  resolutionId?: number
  resolutionNumber?: string
  description: string
  awardedTo?: string
  amount: number
  type: 'tender' | 'mention'
  tenderRef?: string
}

interface Props {
  tenders: TenderAward[]
  mentions: SpendingMention[]
}

type SortKey = 'date' | 'amount' | 'awardedTo' | 'resolution'
type SortDir = 'asc' | 'desc'

export default function SpendingClient({ tenders, mentions }: Props) {
  const [tab, setTab] = useState<'tenders' | 'mentions'>('tenders')
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [search, setSearch] = useState('')
  const [minAmount, setMinAmount] = useState('')
  const [maxAmount, setMaxAmount] = useState('')

  const tenderRows: UnifiedRow[] = useMemo(
    () =>
      tenders.map((t) => ({
        id: `t-${t.id}`,
        date: t.meeting_date,
        resolutionId: t.resolution_id,
        resolutionNumber: extractResolutionNumber(t.description),
        description: t.description,
        awardedTo: t.awarded_to,
        amount: t.amount,
        type: 'tender' as const,
        tenderRef: t.tender_ref,
      })),
    [tenders]
  )

  const mentionRows: UnifiedRow[] = useMemo(
    () =>
      mentions.map((m) => ({
        id: `m-${m.id}`,
        date: m.meeting_date,
        resolutionId: m.resolution_id,
        description: m.context,
        amount: m.amount,
        type: 'mention' as const,
      })),
    [mentions]
  )

  const rows = tab === 'tenders' ? tenderRows : mentionRows

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (search) {
        const q = search.toLowerCase()
        const matches =
          r.description.toLowerCase().includes(q) ||
          (r.awardedTo?.toLowerCase().includes(q) ?? false) ||
          (r.resolutionNumber?.toLowerCase().includes(q) ?? false) ||
          (r.tenderRef?.toLowerCase().includes(q) ?? false)
        if (!matches) return false
      }
      if (minAmount && !isNaN(Number(minAmount)) && r.amount < Number(minAmount)) return false
      if (maxAmount && !isNaN(Number(maxAmount)) && r.amount > Number(maxAmount)) return false
      return true
    })
  }, [rows, search, minAmount, maxAmount])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0
      switch (sortKey) {
        case 'date':
          cmp = a.date.localeCompare(b.date)
          break
        case 'amount':
          cmp = a.amount - b.amount
          break
        case 'awardedTo':
          cmp = (a.awardedTo ?? '').localeCompare(b.awardedTo ?? '')
          break
        case 'resolution':
          cmp = (a.resolutionNumber ?? '').localeCompare(b.resolutionNumber ?? '')
          break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const exportCsv = () => {
    const headers = tab === 'tenders'
      ? ['Date', 'Resolution', 'Description', 'Awarded To', 'Tender Ref', 'Amount (AUD)']
      : ['Date', 'Resolution ID', 'Context', 'Amount (AUD)']

    const csvRows = sorted.map((r) => {
      if (tab === 'tenders') {
        return [
          r.date,
          r.resolutionNumber ?? '',
          `"${r.description.replace(/"/g, '""').slice(0, 200)}"`,
          r.awardedTo ?? '',
          r.tenderRef ?? '',
          r.amount,
        ]
      }
      return [
        r.date,
        r.resolutionId ?? '',
        `"${r.description.replace(/"/g, '""').slice(0, 200)}"`,
        r.amount,
      ]
    })

    const csv = [headers.join(','), ...csvRows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nbc-${tab}-export.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setTab('tenders')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            tab === 'tenders'
              ? 'border-[#1a5276] text-[#1a5276]'
              : 'border-transparent text-[#666] hover:text-[#1a1a1a]'
          }`}
        >
          Tender awards ({tenders.length})
        </button>
        <button
          onClick={() => setTab('mentions')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            tab === 'mentions'
              ? 'border-[#1a5276] text-[#1a5276]'
              : 'border-transparent text-[#666] hover:text-[#1a1a1a]'
          }`}
        >
          Spending mentions ({mentions.length})
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-1 min-w-[160px] focus:outline-none focus:border-[#1a5276]"
        />
        <input
          type="number"
          placeholder="Min amount ($)"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm w-36 focus:outline-none focus:border-[#1a5276]"
        />
        <input
          type="number"
          placeholder="Max amount ($)"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm w-36 focus:outline-none focus:border-[#1a5276]"
        />
        <button
          onClick={exportCsv}
          className="px-4 py-2 text-sm font-medium bg-[#1a5276] text-white rounded-md hover:bg-[#2e86c1] transition-colors"
        >
          Export CSV
        </button>
      </div>

      <p className="text-sm text-[#666] mb-3">
        {sorted.length} of {rows.length} records shown
      </p>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        {tab === 'tenders' ? (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <SortTh label="Date" col="date" current={sortKey} dir={sortDir} onSort={handleSort} />
                <SortTh label="Resolution" col="resolution" current={sortKey} dir={sortDir} onSort={handleSort} />
                <th className="px-4 py-3 text-left text-xs font-medium text-[#1a1a1a] uppercase tracking-wide">Description</th>
                <SortTh label="Awarded to" col="awardedTo" current={sortKey} dir={sortDir} onSort={handleSort} />
                <SortTh label="Amount" col="amount" current={sortKey} dir={sortDir} onSort={handleSort} />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sorted.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-[#666]">No results.</td></tr>
              ) : sorted.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap text-[#666]">
                    {formatShortDate(r.date)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {r.resolutionNumber ? (
                      <Link
                        href={`/resolution/${resolutionNumberToSlug(r.resolutionNumber)}`}
                        className="text-[#1a5276] hover:underline"
                      >
                        {r.resolutionNumber}
                      </Link>
                    ) : (
                      <span className="text-[#666]">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#1a1a1a] max-w-sm">
                    <span className="line-clamp-2 text-xs">
                      {r.tenderRef ? `[${r.tenderRef}] ` : ''}
                      {r.description.slice(0, 120)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#1a1a1a] text-sm font-medium whitespace-nowrap">
                    {r.awardedTo ?? '—'}
                  </td>
                  <td className="px-4 py-3 font-mono text-right whitespace-nowrap font-medium text-[#1a5276]">
                    {formatCurrencyFull(r.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <SortTh label="Date" col="date" current={sortKey} dir={sortDir} onSort={handleSort} />
                <th className="px-4 py-3 text-left text-xs font-medium text-[#1a1a1a] uppercase tracking-wide">Resolution</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#1a1a1a] uppercase tracking-wide">Context</th>
                <SortTh label="Amount" col="amount" current={sortKey} dir={sortDir} onSort={handleSort} />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sorted.length === 0 ? (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-[#666]">No results.</td></tr>
              ) : sorted.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap text-[#666]">
                    {formatShortDate(r.date)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {r.resolutionId ? (
                      <span className="text-[#666]">{r.resolutionId}</span>
                    ) : '—'}
                  </td>
                  <td className="px-4 py-3 text-[#1a1a1a] max-w-md">
                    <span className="line-clamp-2 text-xs">{r.description}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-right whitespace-nowrap font-medium text-[#1a5276]">
                    {formatCurrencyFull(r.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function SortTh({
  label, col, current, dir, onSort,
}: {
  label: string
  col: SortKey
  current: SortKey
  dir: SortDir
  onSort: (col: SortKey) => void
}) {
  const active = current === col
  return (
    <th className="px-4 py-3 text-left">
      <button
        onClick={() => onSort(col)}
        className={`flex items-center gap-1 text-xs uppercase tracking-wide font-medium hover:text-[#1a5276] ${
          active ? 'text-[#1a5276]' : 'text-[#1a1a1a]'
        }`}
      >
        {label}
        <span className="text-[#999]">{active ? (dir === 'asc' ? '↑' : '↓') : '⇅'}</span>
      </button>
    </th>
  )
}

function extractResolutionNumber(description: string): string | undefined {
  const match = description.match(/^(\d+\/\d+)\s+RESOLVED/)
  return match?.[1]
}
