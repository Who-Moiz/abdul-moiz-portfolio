'use client'

import { Brain, Code2, Cpu, GraduationCap, Lightbulb, ScanEye, Sparkles } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { EDUCATION } from '@/lib/data'

const focusAreas = [
  { icon: Brain, label: 'Artificial Intelligence' },
  { icon: Cpu, label: 'Machine Learning' },
  { icon: ScanEye, label: 'Computer Vision' },
  { icon: Sparkles, label: 'Deep Learning' },
  { icon: Lightbulb, label: 'NLP & Generative AI' },
  { icon: Code2, label: 'Software Development' },
]

export function About() {
  const edu = EDUCATION[0]

  return (
    <section id="about" className="relative bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Turning curiosity into intelligent systems"
          description="Grounded in computer science fundamentals and driven by hands-on experimentation across modern AI domains."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card-lift flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m <strong className="font-semibold text-foreground">Abdul Moiz</strong>, a{' '}
                  <strong className="font-semibold text-foreground">BS Artificial Intelligence</strong>{' '}
                  student at the University of Management and Technology (UMT), Lahore, with 6 of 8 semesters completed and expected graduation in 2027.
                </p>
                <p>
                  My work focuses on building practical applications across{' '}
                  <strong className="font-semibold text-foreground">
                    Machine Learning, Deep Learning, Computer Vision, NLP, and Generative AI
                  </strong>
                  . From fine-tuning object detectors on aerial drone imagery to designing RNN/LSTM handwriting synthesis pipelines and automated media workflows, I enjoy taking models from experimentation to usable software.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {focusAreas.map((area) => (
                  <span
                    key={area.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent-blue/40"
                  >
                    <area.icon className="h-4 w-4 text-accent-blue" />
                    {area.label}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={1} className="lg:col-span-5">
            <div className="card-lift relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent-teal/10 blur-2xl" />

              <div>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
                      Education
                    </p>
                    <h3 className="text-lg font-bold text-foreground">
                      {edu.degree}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm font-medium text-foreground">
                  {edu.institution}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {edu.details}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm">
                  <span className="font-semibold text-foreground">{edu.period}</span>
                  <span className="rounded-full bg-accent-teal/15 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                    {edu.status}
                  </span>
                </div>

                <div className="rounded-xl border border-border bg-background px-4 py-3">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-muted-foreground">Degree Progress</span>
                    <span className="font-semibold text-foreground">6 / 8 Semesters</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-brand-gradient transition-all duration-700"
                      style={{ width: `${edu.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
