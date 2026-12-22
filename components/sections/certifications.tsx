'use client'

import { Award } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-border bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials in progress"
        />

        <Reveal>
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-background px-6 py-10 text-center sm:flex-row sm:px-8 sm:text-left">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-sm">
              <Award className="h-7 w-7" />
            </span>
            <div>
              <h3 className="text-base font-bold text-foreground">
                Verified certifications will be listed here
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                I am actively pursuing formal credentials in Machine Learning and Deep Learning. Only verified, completed certifications will be published in this section.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
