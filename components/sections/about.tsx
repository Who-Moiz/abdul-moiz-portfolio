'use client'

import {
  Brain,
  Cpu,
  GraduationCap,
  Lightbulb,
  ScanEye,
  Sparkles,
} from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Card } from '@/components/ui/card'

const focusAreas = [
  { icon: Brain, label: 'Machine Learning' },
  { icon: Cpu, label: 'Deep Learning' },
  { icon: Sparkles, label: 'Generative AI' },
  { icon: ScanEye, label: 'Computer Vision' },
  { icon: Lightbulb, label: 'NLP' },
]

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Turning curiosity into intelligent systems"
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <Card className="gradient-border h-full border-border bg-card/60 p-7">
              <p className="leading-relaxed text-muted-foreground">
                I am a{' '}
                <span className="font-medium text-foreground">
                  BS Artificial Intelligence
                </span>{' '}
                student at the University of Management and Technology (UMT),
                Lahore, where I have successfully completed 6 semesters and am on
                track to graduate in 2027. My passion sits at the intersection of{' '}
                <span className="font-medium text-foreground">
                  Machine Learning, Deep Learning, NLP, Computer Vision, and
                  Generative AI
                </span>
                .
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                I love learning through real-world AI projects — building,
                breaking, and refining models until ideas become intelligent
                applications. I am especially interested in AI research and
                intelligent automation, and I am constantly exploring the latest
                tools and techniques shaping the future of the field.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {focusAreas.map((area) => (
                  <span
                    key={area.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3.5 py-1.5 text-sm font-medium"
                  >
                    <area.icon className="h-4 w-4 text-brand-indigo" />
                    {area.label}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={1} className="lg:col-span-2">
            <Card className="gradient-border relative h-full overflow-hidden border-border bg-card/60 p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-indigo/20 blur-3xl" />
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand via-brand-indigo to-brand-purple text-white">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold">Education</h3>
                  <p className="text-sm text-muted-foreground">Current Degree</p>
                </div>
              </div>

              <div className="mt-6 space-y-1">
                <p className="text-lg font-semibold">BS Artificial Intelligence</p>
                <p className="text-sm text-muted-foreground">
                  University of Management and Technology (UMT)
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-secondary/40 px-4 py-3">
                <span className="text-sm font-medium">2023 – 2027</span>
                <span className="rounded-full bg-brand-indigo/15 px-3 py-1 text-xs font-medium text-brand-indigo">
                  Expected
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-border bg-secondary/40 px-4 py-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Semesters Completed</span>
                  <span className="font-medium">6 / 8</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-brand via-brand-indigo to-brand-purple" />
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
