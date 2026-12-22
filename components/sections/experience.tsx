'use client'

import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { EDUCATION, EXPERIENCE } from '@/lib/data'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Background & journey"
          description="Academic foundation in Artificial Intelligence paired with practical operational and leadership experience."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Experience column */}
          <Reveal>
            <div className="card-lift flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
                    Experience
                  </p>
                  <h3 className="text-lg font-bold text-foreground">
                    {EXPERIENCE[0].company}
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm">
                <span className="font-semibold text-foreground">
                  {EXPERIENCE[0].role}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {EXPERIENCE[0].period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {EXPERIENCE[0].responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Education column */}
          <Reveal delay={1}>
            <div className="card-lift flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-teal/15 text-teal-800">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Education
                  </p>
                  <h3 className="text-lg font-bold text-foreground">
                    {EDUCATION[0].degree}
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm">
                <span className="font-semibold text-foreground">
                  {EDUCATION[0].period}
                </span>
                <span className="rounded-full bg-accent-teal/15 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                  {EDUCATION[0].status}
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-foreground">
                {EDUCATION[0].institution}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {EDUCATION[0].details}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-muted-foreground">Academic Progress</span>
                  <span className="font-semibold text-foreground">6 / 8 Semesters</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-brand-gradient"
                    style={{ width: `${EDUCATION[0].progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
