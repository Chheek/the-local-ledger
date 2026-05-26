'use client'

import { useState, useMemo, useEffect } from 'react'
import ResolutionCard from './ResolutionCard'
import type { Resolution } from '@/lib/types'
import { normaliseOutcome } from '@/lib/utils'

interface Props {
  resolutions: Resolution[]
}

const OUTCOMES = ['All', 'Carried', 'Carried by exception', 'Carried unanimous', 'Lost']
const PAGE_SIZE = 25

export default function ResolutionsClient({ resolutions }: Props) {
  const [search, setSearch] = useState('')
  const [outcome, setOutcome] = useState('All')
  const [ward, setWard] = useState('All')
  const [page, setPage] = useState(1)

  const wards = useMemo(() => {
    const set = new Set(resolutions.map((r) => r.mover_ward).filter(Boolean))
    return ['All', ...Array.from(set).sort()]
  }, [resolutions])

  const filtered = useMemo(() => {
    return resolutions.filter((r) => {
      if (search) {
        const q = search.toLowerCase()
        const matches =
          r.item_title.toLowerCase().includes(q) ||
          r.motion_text.toLowerCase().includes(q) ||
          r.resolution_number.toLowerCase().includes(q)
        if (!matches) return false
      }
      if (outcome !== 'All') {
        const norm = normaliseOutcome(r.outcome)
        if (outcome === 'Carried' && !norm.startsWith('CARRIED')) return false
        if (outcome === 'Carried by exception' && norm !== 'CARRIED BY EXCEPTION') return false
        if (
          outcome === 'Carried unanimous' &&
          norm !== 'CARRIED UNANIMOUS' &&
          norm !== 'CARRIED UNANIMOUSLY'
        )
          return false
        if (outcome === 'Lost' && norm !== 'LOST') return false
      }
      if (ward !== 'All' && r.mover_ward !== ward) return false
      return true
    })
  }, [resolutions, search, outcome, ward])

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1)
  }, [search, outcome, ward])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search resolutions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-1 min-w-[200px] focus:outline-none focus:border-[#1a5276] focus:ring-1 focus:ring-[#1a5276]"
          aria-label="Search resolutions"
        />
        <select
          value={outcome}
          onChange={(e) => setOutcome(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1a5276]"
          aria-label="Filter by outcome"
        >
          {OUTCOMES.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <select
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#1a5276]"
          aria-label="Filter by mover ward"
        >
          {wards.map((w) => (
            <option key={w}>{w}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-[#666] mb-4">
        Showing {Math.min(PAGE_SIZE, filtered.length - (page - 1) * PAGE_SIZE)} of{' '}
        {filtered.length} resolutions
        {search || outcome !== 'All' || ward !== 'All' ? ' (filtered)' : ''}
      </p>

      {/* Resolution cards */}
      {paginated.length === 0 ? (
        <p className="text-[#666] text-sm py-8 text-center">
          No resolutions match your filters.
        </p>
      ) : (
        <div className="flex flex-col gap-3 mb-6">
          {paginated.map((r) => (
            <ResolutionCard key={r.id} resolution={r} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 hover:border-[#1a5276] hover:text-[#1a5276] transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-[#666]">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 hover:border-[#1a5276] hover:text-[#1a5276] transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
