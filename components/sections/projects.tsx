'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { PROJECTS } from '@/lib/data'

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built & explored"
          description="A selection of AI and software projects where I experimented with deep learning, sequence modeling, and object-oriented design."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={i}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="h-full"
              >
                <Card className="group gradient-border relative flex h-full flex-col overflow-hidden border-border bg-card/60 p-6">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-indigo/10 blur-3xl transition-opacity group-hover:opacity-100 md:opacity-0" />
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-indigo" />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className="rounded-full font-normal"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </Reveal>
          ))}

          {/* Coming soon placeholders */}
          {Array.from({ length: 3 }).map((_, i) => (
            <Reveal key={`soon-${i}`} delay={PROJECTS.length + i}>
              <Card className="group relative flex h-full min-h-52 flex-col items-center justify-center overflow-hidden border border-dashed border-border bg-card/30 p-6 text-center">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-brand-purple/5" />
                <motion.span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary/50 text-brand-indigo"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                >
                  <Sparkles className="h-5 w-5" />
                </motion.span>
                <p className="mt-4 font-semibold">Coming Soon</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  A new AI experiment is in the works.
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
