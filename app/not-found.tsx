import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-[#1a5276] mb-4">Page not found</h1>
      <p className="text-[#666] mb-6">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="px-4 py-2 bg-[#1a5276] text-white rounded-md text-sm font-medium hover:bg-[#2e86c1] transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
