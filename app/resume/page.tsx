import type { Metadata } from 'next'
import { CONTACT, EXPERIENCE, PROJECTS, SKILL_GROUPS } from '@/lib/data'
import { PrintButton } from './print-button'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume of Abdul Moiz — BS Artificial Intelligence student at UMT Lahore.',
}

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-white px-8 py-12 text-neutral-900 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <a href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
          ← Back to portfolio
        </a>
        <PrintButton />
      </div>

      <header className="border-b border-neutral-200 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Abdul Moiz</h1>
        <p className="mt-1 font-medium text-indigo-600">
          AI Enthusiast • Future Machine Learning Engineer • Deep Learning Explorer
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-600">
          <span>{CONTACT.email}</span>
          <span>{CONTACT.phone}</span>
          <span>{CONTACT.location}</span>
          <span>linkedin.com/in/whomoiz</span>
          <span>github.com/Who-Moiz</span>
        </div>
      </header>

      <Section title="Summary">
        <p className="text-sm leading-relaxed text-neutral-700">
          BS Artificial Intelligence student at the University of Management and
          Technology (UMT), Lahore, passionate about Machine Learning, Deep
          Learning, NLP, Computer Vision, and Generative AI. Focused on building
          real-world AI projects and exploring AI research and intelligent
          automation.
        </p>
      </Section>

      <Section title="Education">
        <div className="flex items-baseline justify-between">
          <p className="font-semibold">BS Artificial Intelligence</p>
          <p className="text-sm text-neutral-600">2023 – 2027 (Expected)</p>
        </div>
        <p className="text-sm text-neutral-700">
          University of Management and Technology (UMT), Lahore — 6 semesters completed
        </p>
      </Section>

      <Section title="Experience">
        {EXPERIENCE.map((exp) => (
          <div key={exp.company} className="mb-3">
            <div className="flex items-baseline justify-between">
              <p className="font-semibold">{exp.company}</p>
              <p className="text-sm text-neutral-600">{exp.role}</p>
            </div>
            <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed text-neutral-700">
              {exp.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {PROJECTS.map((p) => (
          <div key={p.title} className="mb-3">
            <p className="font-semibold">{p.title}</p>
            <p className="text-sm leading-relaxed text-neutral-700">{p.description}</p>
            <p className="mt-0.5 text-xs text-neutral-500">{p.tech.join(' • ')}</p>
          </div>
        ))}
      </Section>

      <Section title="Skills">
        <div className="space-y-1.5">
          {SKILL_GROUPS.map((g) => (
            <p key={g.title} className="text-sm text-neutral-700">
              <span className="font-semibold">{g.title}: </span>
              {g.skills.join(', ')}
            </p>
          ))}
        </div>
      </Section>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-indigo-600">
        {title}
      </h2>
      {children}
    </section>
  )
}
