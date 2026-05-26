export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function resolutionNumberToSlug(number: string): string {
  return number.replace('/', '-')
}

export function slugToResolutionNumber(slug: string): string {
  const lastHyphen = slug.lastIndexOf('-')
  if (lastHyphen === -1) return slug
  return slug.substring(0, lastHyphen) + '/' + slug.substring(lastHyphen + 1)
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) {
    return '$' + (amount / 1_000_000).toFixed(2) + 'M'
  }
  if (amount >= 1_000) {
    return '$' + (amount / 1_000).toFixed(0) + 'k'
  }
  return '$' + amount.toLocaleString('en-AU')
}

export function formatCurrencyFull(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function normaliseOutcome(outcome: string): string {
  return outcome.toUpperCase().trim()
}

export function outcomeLabel(outcome: string): string {
  const o = normaliseOutcome(outcome)
  if (o === 'CARRIED') return 'Carried'
  if (o === 'CARRIED UNANIMOUS' || o === 'CARRIED UNANIMOUSLY') return 'Carried unanimous'
  if (o === 'CARRIED BY EXCEPTION') return 'Carried by exception'
  if (o === 'LOST') return 'Lost'
  return outcome
}

export function outcomeColor(outcome: string): {
  bg: string
  text: string
  border: string
} {
  const o = normaliseOutcome(outcome)
  if (o.startsWith('CARRIED')) {
    return { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200' }
  }
  if (o === 'LOST') {
    return { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200' }
  }
  return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' }
}

export function voteColor(vote: string): {
  bg: string
  text: string
  border: string
} {
  const v = vote.toLowerCase()
  if (v === 'for') return { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200' }
  if (v === 'against') return { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200' }
  return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' }
}

export function buildVoteSplit(forCount: number, againstCount: number, total: number): string {
  const absent = total - forCount - againstCount
  if (againstCount === 0 && absent === 0) return `Carried ${forCount}–0`
  if (againstCount === 0) return `Carried ${forCount}–0`
  return `${forCount}–${againstCount}`
}

export function inferCategory(title: string, motionText: string): string | null {
  const combined = (title + ' ' + motionText).toLowerCase()
  if (combined.includes('tender') || combined.includes('rft') || combined.includes('contract award')) return 'Tender'
  if (combined.includes('budget') || combined.includes('financial') || combined.includes('expenditure')) return 'Budget'
  if (combined.includes('notice of motion') || combined.includes('councillor motion')) return 'Notice of Motion'
  if (combined.includes('policy') || combined.includes('strategy') || combined.includes('plan')) return 'Policy'
  return null
}

export function formatPercentage(rate: number): string {
  return (rate * 100).toFixed(1) + '%'
}

export function getCurrentYear(): number {
  return new Date().getFullYear()
}
