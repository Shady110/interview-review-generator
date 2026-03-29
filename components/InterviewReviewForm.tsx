'use client'

import { useState } from 'react'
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
    <div className="space-y-6">
      {/* Form Card */}
      <div className="border border-gray-200 rounded-lg bg-white">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Interview Details</h2>
          <p className="text-sm text-gray-500 mt-0.5">Fill in the interview information below</p>
        </div>

        <div className="px-6 py-5 space-y-8">
          {/* Section 1: Metadata */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Required
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            </div>
          </section>

          {/* Section 1b: Optional metadata */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Optional
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            </div>
          </section>

          {/* Section 2: Notes */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Interview Notes
            </h3>
            <TextareaField
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={updateField('notes')}
              placeholder="Key strengths, weaknesses, examples, red flags, communication..."
              rows={8}
            />
          </section>

          {/* Section 3 & 4: Recommendation + Next Step */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Decision
            </h3>
            <div className="space-y-5">
              <RecommendationPills value={recommendation} onChange={setRecommendation} />
              <SelectField
                label="Next Step"
                name="nextStep"
                value={formData.nextStep}
                onChange={updateField('nextStep')}
                options={NEXT_STEP_OPTIONS}
                placeholder="Select next step..."
              />
            </div>
          </section>
        </div>

        {/* Generate Button */}
        <div className="px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!formValid}
            className="w-full py-2.5 px-4 text-sm font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Generate Review
          </button>
          {!formValid && (
            <p className="text-xs text-gray-400 text-center mt-2">
              Fill in all required fields and select a recommendation to continue
            </p>
          )}
        </div>
      </div>

      {/* Output Section */}
      {isGenerated && (
        <div className="border border-gray-200 rounded-lg bg-white">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-900">Generated Output</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Review and copy the generated content below
            </p>
          </div>
          <div className="p-6">
            <OutputTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              sbiContent={SBI_PLACEHOLDER}
              slackContent={SLACK_PLACEHOLDER}
            />
          </div>
        </div>
      )}
    </div>
  )
}
