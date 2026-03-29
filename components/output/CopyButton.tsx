'use client'

import { useState } from 'react'

interface CopyButtonProps {
  text: string
}

export default function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="text-xs px-3 py-1.5 border border-gray-300 rounded-md text-gray-600 bg-white hover:bg-gray-50 hover:border-gray-400 min-w-[72px]"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}
