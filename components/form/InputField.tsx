'use client'

import TextField from '@mui/material/TextField'

interface InputFieldProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  placeholder?: string
  type?: string
  readOnly?: boolean
}

export default function InputField({
  label,
  name,
  value,
  onChange,
  required,
  placeholder,
  type = 'text',
  readOnly,
}: InputFieldProps) {
  return (
    <TextField
      id={name}
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      size="small"
      fullWidth
      slotProps={{
        input: { readOnly },
        inputLabel: { shrink: type === 'date' || !!value || undefined },
      }}
      sx={readOnly ? { '& .MuiInputBase-input': { color: 'text.secondary' } } : undefined}
    />
  )
}
