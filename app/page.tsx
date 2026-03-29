import InterviewReviewForm from '@/components/InterviewReviewForm'

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Interview Review Generator</h1>
              <p className="text-sm text-gray-500">Internal recruiting tool</p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-500 rounded-full">
              Internal
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <InterviewReviewForm />
      </main>
    </div>
  )
}
