import type { Metadata } from 'next'
import { fetchSpending } from '@/lib/api'
import { formatCurrencyFull } from '@/lib/utils'
import SpendingClient from '@/components/SpendingClient'
import StatTile from '@/components/StatTile'

export const metadata: Metadata = {
  title: 'Spending Ledger',
  description: 'Tender awards and spending recorded at Northern Beaches Council meetings.',
}

export default async function SpendingPage() {
  const spending = await fetchSpending().catch(() => null)

  const tenders = spending?.tender_awards ?? []
  const mentions = spending?.spending_mentions ?? []

  const totalTenders = tenders.length
  const totalValue = tenders.reduce((sum, t) => sum + (t.amount ?? 0), 0)
  const avgValue = totalTenders > 0 ? totalValue / totalTenders : 0
  const largest = tenders.reduce<(typeof tenders)[0] | null>((max, t) => {
    if (!max) return t
    return t.amount > max.amount ? t : max
  }, null)

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a5276] mb-2">
          Spending Ledger
        </h1>
        <p className="text-[#666]">
          Tender awards and spending items recorded in council meeting resolutions.
        </p>
      </div>

      {/* Summary tiles */}
      <section className="mb-8" aria-label="Spending summary">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatTile
            label="Total tenders awarded"
            value={totalTenders}
            sub={totalValue > 0 ? formatCurrencyFull(totalValue) + ' total value' : undefined}
          />
          <StatTile
            label="Average tender amount"
            value={avgValue > 0 ? formatCurrencyFull(avgValue) : '—'}
          />
          <StatTile
            label="Largest tender"
            value={largest ? formatCurrencyFull(largest.amount) : '—'}
            sub={largest?.awarded_to}
          />
        </div>
      </section>

      {spending ? (
        <SpendingClient tenders={tenders} mentions={mentions} />
      ) : (
        <p className="text-[#666] text-sm">Could not load spending data. Please try again later.</p>
      )}
    </div>
  )
}
