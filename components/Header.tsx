'use client'

import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import { useThemeMode } from '@/app/providers'

export default function Header() {
  const { mode, toggleMode } = useThemeMode()

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ maxWidth: 800, width: '100%', mx: 'auto', px: { xs: 2, sm: 3 } }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} lineHeight={1.2}>
            Interview Review Generator
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Internal recruiting tool
          </Typography>
        </Box>

        <Chip
          label="Internal"
          size="small"
          sx={{ mr: 1.5, fontSize: '0.7rem', height: 24 }}
          variant="outlined"
        />

        <IconButton
          onClick={toggleMode}
          size="small"
          aria-label="Toggle dark mode"
          color="inherit"
        >
          {mode === 'dark' ? (
            <LightModeOutlinedIcon fontSize="small" />
          ) : (
            <DarkModeOutlinedIcon fontSize="small" />
          )}
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
