'use client'

import type { OutputTab } from '@/types'
import CopyButton from './CopyButton'

interface OutputTabsProps {
  activeTab: OutputTab
  onTabChange: (tab: OutputTab) => void
  sbiContent: string
  slackContent: string
}

const TABS: { id: OutputTab; label: string }[] = [
  { id: 'sbi', label: 'SBI Review' },
  { id: 'slack', label: 'Slack Scorecard' },
]

export default function OutputTabs({
  activeTab,
  onTabChange,
  sbiContent,
  slackContent,
}: OutputTabsProps) {
  const content = activeTab === 'sbi' ? sbiContent : slackContent

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex border-b border-gray-200 bg-gray-50">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`px-5 py-3 text-sm font-medium border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'border-gray-800 text-gray-900 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-700 bg-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-4 bg-white">
        <div className="flex justify-end mb-3">
          <CopyButton text={content} />
        </div>
        <div className="overflow-y-auto max-h-80 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed font-mono border border-gray-100 rounded-md p-3 bg-gray-50">
          {content}
        </div>
      </div>
    </div>
  )
}
