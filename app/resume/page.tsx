import Link from 'next/link'
import { FileText } from 'lucide-react'
import { withBasePath } from '@/lib/site'

export default function ResumePage() {
  const resumeUrl = withBasePath('/Abdul_Moiz_Resume.pdf')

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center bg-background px-4 py-16 text-center text-foreground">
      <h1 className="text-3xl font-bold tracking-tight">Abdul Moiz — Resume</h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Open or download the latest PDF version of my resume directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <FileText className="h-4 w-4" />
          Open Resume PDF
        </a>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue/50"
        >
          ← Back to Portfolio
        </Link>
      </div>
    </main>
  )
}
