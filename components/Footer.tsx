import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 mt-16 bg-white">
      <div className="max-w-content mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row justify-between gap-4 text-sm text-[#666]">
          <div className="space-y-1">
            <p className="font-medium text-[#1a1a1a]">The Local Ledger</p>
            <p>A factual record of Northern Beaches Council resolutions, votes and spending.</p>
            <p className="text-xs mt-2">
              All summaries are reviewed by a human before publication.
            </p>
          </div>
          <div className="space-y-1 text-right sm:text-right">
            <Link href="/methodology" className="block hover:underline">
              Methodology
            </Link>
            <a
              href="https://northernbeaches.infocouncil.biz"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:underline"
            >
              Source: NBC Meetings Portal
              <ExternalLinkIcon />
            </a>
            <p className="text-xs mt-2">&copy; {year} The Local Ledger</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function ExternalLinkIcon() {
  return (
    <svg
      className="inline-block ml-1 w-3 h-3"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 10L10 2M10 2H5M10 2V7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
