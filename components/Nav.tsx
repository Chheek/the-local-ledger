import Link from 'next/link'

const navLinks = [
  { href: '/resolutions', label: 'Resolutions' },
  { href: '/councillors', label: 'Councillors' },
  { href: '/spending', label: 'Spending' },
  { href: '/resolutions', label: 'Search' },
]

export default function Nav() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-content mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex flex-col no-underline group">
          <span className="text-xl font-bold text-[#1a5276] group-hover:text-[#2e86c1] transition-colors leading-tight">
            The Local Ledger
          </span>
          <span className="text-xs text-[#666] leading-tight hidden sm:block">
            Northern Beaches Council — resolutions, votes &amp; spending
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-1 sm:gap-2 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="px-3 py-1.5 text-sm font-medium text-[#1a1a1a] hover:text-[#1a5276] hover:bg-blue-50 rounded transition-colors no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
