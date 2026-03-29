'use client'

import type { Recommendation } from '@/types'

interface RecommendationPillsProps {
  value: Recommendation
  onChange: (value: Recommendation) => void
}

const PILLS: {
  value: Exclude<Recommendation, null>
  label: string
  activeClass: string
}[] = [
  {
    value: 'strong_yes',
    label: 'Strong Yes',
    activeClass: 'bg-emerald-600 text-white border-emerald-600',
  },
  {
    value: 'yes',
    label: 'Yes',
    activeClass: 'bg-emerald-400 text-white border-emerald-400',
  },
  {
    value: 'no',
    label: 'No',
    activeClass: 'bg-red-400 text-white border-red-400',
  },
  {
    value: 'strong_no',
    label: 'Strong No',
    activeClass: 'bg-red-600 text-white border-red-600',
  },
]

export default function RecommendationPills({ value, onChange }: RecommendationPillsProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-gray-700">
        Recommendation<span className="text-red-500 ml-0.5">*</span>
      </span>
      <div className="flex flex-wrap gap-2">
        {PILLS.map((pill) => (
          <button
            key={pill.value}
            type="button"
            onClick={() => onChange(value === pill.value ? null : pill.value)}
            className={`px-4 py-1.5 text-sm rounded-full border font-medium ${
              value === pill.value
                ? pill.activeClass
                : 'border-gray-300 text-gray-600 bg-white hover:border-gray-400 hover:text-gray-800'
            }`}
          >
            {pill.label}
          </button>
        ))}
        {value !== null && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="px-4 py-1.5 text-sm rounded-full border border-gray-200 text-gray-400 bg-white hover:border-gray-300 hover:text-gray-600"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
