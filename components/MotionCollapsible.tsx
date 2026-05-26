'use client'

import { useState } from 'react'

interface Props {
  motionText: string
}

export default function MotionCollapsible({ motionText }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-sm font-medium text-[#1a5276] hover:text-[#2e86c1] transition-colors"
        aria-expanded={open}
      >
        <svg
          className={`w-4 h-4 transition-transform ${open ? 'rotate-90' : ''}`}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {open ? 'Hide' : 'Show'} original motion text
      </button>
      {open && (
        <div className="mt-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="motion-text text-sm whitespace-pre-wrap">{motionText}</p>
        </div>
      )}
    </div>
  )
}
