'use client'

import Box from '@mui/material/Box'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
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
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue: OutputTab) => onTabChange(newValue)}
          textColor="inherit"
          indicatorColor="primary"
        >
          {TABS.map((tab) => (
            <Tab key={tab.id} value={tab.id} label={tab.label} />
          ))}
        </Tabs>
      </Box>

      <Box sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1.5 }}>
          <CopyButton text={content} />
        </Box>
        <Paper
          variant="outlined"
          sx={{
            p: 2,
            maxHeight: 320,
            overflowY: 'auto',
            bgcolor: 'background.default',
          }}
        >
          <Typography
            variant="body2"
            component="pre"
            sx={{
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap',
              lineHeight: 1.7,
              m: 0,
              color: 'text.primary',
            }}
          >
            {content}
          </Typography>
        </Paper>
      </Box>
    </Box>
  )
}
