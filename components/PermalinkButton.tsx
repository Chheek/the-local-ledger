'use client'

import { useState } from 'react'

export default function PermalinkButton() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: select URL bar
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="text-[#1a5276] hover:underline flex items-center gap-1 text-sm"
    >
      {copied ? (
        <>
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <path d="M2 2h6v1M2 2v6h1" strokeLinecap="round" />
          </svg>
          Permalink
        </>
      )}
    </button>
  )
}
