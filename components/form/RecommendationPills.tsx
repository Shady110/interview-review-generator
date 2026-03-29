'use client'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToggleButton from '@mui/material/ToggleButton'
import Button from '@mui/material/Button'
import type { Recommendation } from '@/types'

interface RecommendationPillsProps {
  value: Recommendation
  onChange: (value: Recommendation) => void
}

const PILLS: {
  value: Exclude<Recommendation, null>
  label: string
  selectedColor: string
  selectedBg: string
  selectedHover: string
}[] = [
  {
    value: 'strong_yes',
    label: 'Strong Yes',
    selectedBg: '#15803d',
    selectedColor: '#ffffff',
    selectedHover: '#166534',
  },
  {
    value: 'yes',
    label: 'Yes',
    selectedBg: '#22c55e',
    selectedColor: '#ffffff',
    selectedHover: '#16a34a',
  },
  {
    value: 'no',
    label: 'No',
    selectedBg: '#f87171',
    selectedColor: '#ffffff',
    selectedHover: '#ef4444',
  },
  {
    value: 'strong_no',
    label: 'Strong No',
    selectedBg: '#dc2626',
    selectedColor: '#ffffff',
    selectedHover: '#b91c1c',
  },
]

export default function RecommendationPills({ value, onChange }: RecommendationPillsProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
      <Typography variant="body2" fontWeight={500}>
        Recommendation <Typography component="span" color="error" variant="body2">*</Typography>
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
        <ToggleButtonGroup
          exclusive
          value={value}
          onChange={(_, newValue) => {
            if (newValue !== undefined) onChange(newValue)
          }}
          size="small"
          sx={{ flexWrap: 'wrap', gap: 1, '& .MuiToggleButtonGroup-grouped': { borderRadius: '20px !important', border: '1px solid !important', mx: 0 } }}
        >
          {PILLS.map((pill) => (
            <ToggleButton
              key={pill.value}
              value={pill.value}
              sx={{
                px: 2,
                py: 0.5,
                borderRadius: '20px',
                '&.Mui-selected': {
                  bgcolor: pill.selectedBg,
                  color: pill.selectedColor,
                  '&:hover': { bgcolor: pill.selectedHover },
                },
              }}
            >
              {pill.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {value !== null && (
          <Button
            size="small"
            variant="text"
            color="inherit"
            onClick={() => onChange(null)}
            sx={{ fontSize: '0.75rem', color: 'text.secondary', minWidth: 0, px: 1 }}
          >
            Clear
          </Button>
        )}
      </Box>
    </Box>
  )
}
