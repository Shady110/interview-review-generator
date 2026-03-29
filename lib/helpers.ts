import type { FormData, Recommendation } from '@/types'

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0]
}

export function isFormValid(formData: FormData, recommendation: Recommendation): boolean {
  return (
    formData.candidateName.trim() !== '' &&
    formData.role.trim() !== '' &&
    formData.interviewerName.trim() !== '' &&
    formData.stage !== '' &&
    recommendation !== null
  )
}

export function getInitialFormData(): FormData {
  return {
    candidateName: '',
    role: '',
    interviewerName: '',
    stage: '',
    date: getTodayDate(),
    languages: '',
    location: '',
    noticePeriod: '',
    salaryExpectation: '',
    notes: '',
    nextStep: '',
  }
}
