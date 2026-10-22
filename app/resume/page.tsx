import Link from 'next/link'
import { Download, ExternalLink } from 'lucide-react'

const RESUME_URL = '/Abdul_Moiz_Resume.pdf'

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-white px-4 py-8 text-neutral-900 print:py-0 sm:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
          ← Back to portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <ExternalLink className="h-4 w-4" />
            Open PDF
          </a>

          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-sm">
        <iframe
          src={RESUME_URL}
          title="Abdul Moiz Resume"
          className="h-[calc(100vh-8rem)] w-full min-h-[700px] border-0"
        />
      </div>
    </main>
  )
}
