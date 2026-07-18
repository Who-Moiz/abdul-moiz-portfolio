'use client'

import { motion } from 'framer-motion'
import { BookOpen, FlaskConical, PenLine } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Card } from '@/components/ui/card'

const placeholders = [
  { icon: PenLine, label: 'Articles' },
  { icon: FlaskConical, label: 'Research Notes' },
  { icon: BookOpen, label: 'Tutorials' },
]

export function Blog() {
  return (
    <section id="blog" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Blog / Research"
          title="Insights & experiments"
          description="I'll be sharing writeups on AI research, project breakdowns, and things I learn along the way."
        />

        <div className="grid gap-6 sm:grid-cols-3">
          {placeholders.map((p, i) => (
            <Reveal key={p.label} delay={i}>
              <Card className="group relative flex h-full min-h-56 flex-col items-center justify-center overflow-hidden border border-dashed border-border bg-card/30 p-6 text-center">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-brand-purple/5" />
                <motion.span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary/50 text-brand-indigo"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                >
                  <p.icon className="h-5 w-5" />
                </motion.span>
                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  {p.label}
                </p>
                <p className="mt-1 font-semibold">Coming Soon</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
