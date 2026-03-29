import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Header from '@/components/Header'
import InterviewReviewForm from '@/components/InterviewReviewForm'

export default function Page() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />
      <Container maxWidth="md" sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
        <InterviewReviewForm />
      </Container>
    </Box>
  )
}
