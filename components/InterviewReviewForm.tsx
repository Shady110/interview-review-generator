'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'

import type { FormData, Recommendation, OutputTab } from '@/types'
import { isFormValid, getInitialFormData } from '@/lib/helpers'
import InputField from './form/InputField'
import TextareaField from './form/TextareaField'
import SelectField from './form/SelectField'
import RecommendationPills from './form/RecommendationPills'
import OutputTabs from './output/OutputTabs'

const STAGE_OPTIONS = [
  { value: 'screening', label: 'Screening' },
  { value: 'technical', label: 'Technical' },
  { value: 'behavioural', label: 'Behavioural' },
  { value: 'final', label: 'Final Round' },
  { value: 'offer', label: 'Offer Discussion' },
]

const NEXT_STEP_OPTIONS = [
  { value: 'move_forward', label: 'Move forward' },
  { value: 'on_hold', label: 'On hold' },
  { value: 'reject', label: 'Reject' },
]

const SBI_PLACEHOLDER = `[SBI Review will be generated here]

Situation:
The candidate applied for the [Role] position and was interviewed at the [Stage] stage on [Date].

Behaviour:
[AI-generated summary of candidate behaviours based on interview notes]

Impact:
[AI-generated assessment of the candidate's potential impact]

Recommendation: [Strong Yes / Yes / No / Strong No]
Next Step: [Move forward / On hold / Reject]`

const SLACK_PLACEHOLDER = `*Interview Scorecard — [Candidate Name]*
Role: [Role] | Stage: [Stage] | Date: [Date]
Interviewer: [Interviewer Name]

*Strengths*
• [AI-generated strength 1]
• [AI-generated strength 2]

*Concerns*
• [AI-generated concern 1]

*Verdict:* [Strong Yes / Yes / No / Strong No]
*Next Step:* [Move forward / On hold / Reject]`

const TWO_COL = { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }

function SectionLabel({ children }: { children: string }) {
  return (
    <Typography
      variant="overline"
      color="text.secondary"
      sx={{ display: 'block', mb: 2, letterSpacing: '0.1em', fontSize: '0.7rem' }}
    >
      {children}
    </Typography>
  )
}

export default function InterviewReviewForm() {
  const [formData, setFormData] = useState<FormData>(getInitialFormData())
  const [recommendation, setRecommendation] = useState<Recommendation>(null)
  const [activeTab, setActiveTab] = useState<OutputTab>('sbi')
  const [isGenerated, setIsGenerated] = useState(false)

  const updateField = (field: keyof FormData) => (value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleGenerate = () => {
    if (!isFormValid(formData, recommendation)) return
    setIsGenerated(true)
  }

  const formValid = isFormValid(formData, recommendation)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Form Card */}
      <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
        <Box sx={{ px: 3, py: 2.5, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="subtitle1" fontWeight={600}>
            Interview Details
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Fill in the interview information below
          </Typography>
        </Box>

        <Box sx={{ px: 3, py: 3, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Required fields */}
          <Box>
            <SectionLabel>Required</SectionLabel>
            <Box sx={TWO_COL}>
              <InputField
                label="Candidate Name"
                name="candidateName"
                value={formData.candidateName}
                onChange={updateField('candidateName')}
                placeholder="e.g. Jane Smith"
                required
              />
              <InputField
                label="Role"
                name="role"
                value={formData.role}
                onChange={updateField('role')}
                placeholder="e.g. Senior Engineer"
                required
              />
              <InputField
                label="Interviewer Name"
                name="interviewerName"
                value={formData.interviewerName}
                onChange={updateField('interviewerName')}
                placeholder="e.g. John Doe"
                required
              />
              <SelectField
                label="Interview Stage"
                name="stage"
                value={formData.stage}
                onChange={updateField('stage')}
                options={STAGE_OPTIONS}
                placeholder="Select stage..."
                required
              />
              <InputField
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={updateField('date')}
                readOnly
              />
            </Box>
          </Box>

          <Divider />

          {/* Optional fields */}
          <Box>
            <SectionLabel>Optional</SectionLabel>
            <Box sx={TWO_COL}>
              <InputField
                label="Languages"
                name="languages"
                value={formData.languages}
                onChange={updateField('languages')}
                placeholder="e.g. English, Arabic"
              />
              <InputField
                label="Location"
                name="location"
                value={formData.location}
                onChange={updateField('location')}
                placeholder="e.g. Cairo, Remote"
              />
              <InputField
                label="Notice Period"
                name="noticePeriod"
                value={formData.noticePeriod}
                onChange={updateField('noticePeriod')}
                placeholder="e.g. 1 month"
              />
              <InputField
                label="Salary Expectation"
                name="salaryExpectation"
                value={formData.salaryExpectation}
                onChange={updateField('salaryExpectation')}
                placeholder="e.g. $80,000"
              />
            </Box>
          </Box>

          <Divider />

          {/* Interview Notes */}
          <Box>
            <SectionLabel>Interview Notes</SectionLabel>
            <TextareaField
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={updateField('notes')}
              placeholder="Key strengths, weaknesses, examples, red flags, communication..."
              rows={8}
            />
          </Box>

          <Divider />

          {/* Decision */}
          <Box>
            <SectionLabel>Decision</SectionLabel>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <RecommendationPills value={recommendation} onChange={setRecommendation} />
              <SelectField
                label="Next Step"
                name="nextStep"
                value={formData.nextStep}
                onChange={updateField('nextStep')}
                options={NEXT_STEP_OPTIONS}
                placeholder="Select next step..."
              />
            </Box>
          </Box>
        </Box>

        {/* Generate Button */}
        <Box
          sx={{
            px: 3,
            py: 2.5,
            borderTop: 1,
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Button
            variant="contained"
            fullWidth
            onClick={handleGenerate}
            disabled={!formValid}
            disableElevation
            sx={{
              py: 1.25,
              bgcolor: 'primary.main',
              '&:hover': { bgcolor: 'primary.dark' },
            }}
          >
            Generate Review
          </Button>
          {!formValid && (
            <Typography variant="caption" color="text.secondary" align="center">
              Fill in all required fields and select a recommendation to continue
            </Typography>
          )}
        </Box>
      </Paper>

      {/* Output Section */}
      {isGenerated && (
        <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
          <Box sx={{ px: 3, py: 2.5, borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Generated Output
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Review and copy the generated content below
            </Typography>
          </Box>
          <Box sx={{ px: 3, py: 3 }}>
            <OutputTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              sbiContent={SBI_PLACEHOLDER}
              slackContent={SLACK_PLACEHOLDER}
            />
          </Box>
        </Paper>
      )}
    </Box>
  )
}
