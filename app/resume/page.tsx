import Link from 'next/link'

const RESUME_URL = '/Abdul_Moiz_Resume.pdf'

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-white px-4 py-8 text-neutral-900 print:py-0 sm:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
          ← Back to portfolio
        </Link>
      </div>
    </main>
  )
}
