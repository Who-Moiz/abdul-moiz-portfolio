'use client'

import { Briefcase, CheckCircle2 } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Card } from '@/components/ui/card'
import { EXPERIENCE } from '@/lib/data'

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Professional experience that sharpened my leadership, communication, and problem-solving skills."
        />

        <div className="relative">
          {/* timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand via-brand-indigo to-brand-purple md:left-1/2" />

          {EXPERIENCE.map((exp, i) => (
            <Reveal key={exp.company} delay={i}>
              <div className="relative pl-12 md:pl-0">
                <span className="absolute left-[9px] top-6 z-10 h-3.5 w-3.5 rounded-full border-2 border-background bg-gradient-to-br from-brand to-brand-purple md:left-1/2 md:-translate-x-1/2" />
                <div className="md:ml-[calc(50%+2rem)]">
                  <Card className="gradient-border border-border bg-card/60 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-purple/20 text-brand-indigo">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold">{exp.company}</h3>
                        <p className="text-sm text-brand-indigo">{exp.role}</p>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigo/80" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
