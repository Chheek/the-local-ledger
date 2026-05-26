import type { Metadata } from 'next'
import { fetchAllResolutions } from '@/lib/api'
import ResolutionsClient from '@/components/ResolutionsClient'

export const metadata: Metadata = {
  title: 'Resolutions',
  description: 'All Northern Beaches Council resolutions — searchable and filterable.',
}

export default async function ResolutionsPage() {
  const resolutions = await fetchAllResolutions().catch(() => [])

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a5276] mb-2">Resolutions</h1>
        <p className="text-[#666]">
          {resolutions.length} resolutions recorded. Search, filter, or browse below.
        </p>
      </div>
      <ResolutionsClient resolutions={resolutions} />
    </div>
  )
}
