'use client'

import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import type { SelectOption } from '@/types'

interface SelectFieldProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  required?: boolean
  placeholder?: string
}

export default function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required,
  placeholder = 'Select...',
}: SelectFieldProps) {
  return (
    <FormControl size="small" fullWidth required={required}>
      <InputLabel shrink id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={name}
        value={value}
        label={label}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
        notched
      >
        <MenuItem value="" disabled>
          {placeholder}
        </MenuItem>
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
