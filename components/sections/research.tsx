'use client'

import { ArrowUpRight, FlaskConical } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { RESEARCH_WORK } from '@/lib/data'

export function Research() {
  return (
    <section
      id="research"
      className="surface-navy relative overflow-hidden py-20 sm:py-24"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-accent-blue/16 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          tone="dark"
          eyebrow="Research & Technical Work"
          title="Applied AI explorations & experiments"
          description="Selected technical studies and engineering prototypes across computer vision, sequence modeling, speech synthesis, and multimodal pipelines."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {RESEARCH_WORK.map((item, idx) => (
            <Reveal key={item.title} delay={idx}>
              <article className="navy-card group flex h-full flex-col justify-between rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-teal/45 hover:bg-white/8 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-teal/35 bg-accent-teal/12 px-3 py-1 text-xs font-semibold text-accent-teal">
                      <FlaskConical className="h-3.5 w-3.5" />
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/12 bg-white/6 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-teal transition-colors hover:text-white"
                    >
                      <span>{item.repoLabel ?? 'View Repository'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
