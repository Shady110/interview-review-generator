'use client'

import { useState } from 'react'
import Button from '@mui/material/Button'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckIcon from '@mui/icons-material/Check'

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
    <Button
      size="small"
      variant="outlined"
      color="inherit"
      startIcon={copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
      onClick={handleCopy}
      sx={{
        fontSize: '0.75rem',
        minWidth: 80,
        color: 'text.secondary',
        borderColor: 'divider',
      }}
    >
      {copied ? 'Copied!' : 'Copy'}
    </Button>
  )
}
