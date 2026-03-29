'use client'

import TextField from '@mui/material/TextField'

interface TextareaFieldProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  required?: boolean
}

export default function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 6,
  required,
}: TextareaFieldProps) {
  return (
    <TextField
      id={name}
      name={name}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      multiline
      minRows={rows}
      fullWidth
    />
  )
}
