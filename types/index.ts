export type Recommendation = 'strong_yes' | 'yes' | 'no' | 'strong_no' | null

export type OutputTab = 'sbi' | 'slack'

export interface FormData {
  candidateName: string
  role: string
  interviewerName: string
  stage: string
  date: string
  languages: string
  location: string
  noticePeriod: string
  salaryExpectation: string
  notes: string
  nextStep: string
}

export interface SelectOption {
  value: string
  label: string
}
