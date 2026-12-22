'use client'

import { Brain, Code2, Layers, ScanEye, Users, Wrench } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { SKILL_GROUPS, type SkillGroup } from '@/lib/data'

const ICON_MAP: Record<SkillGroup['iconKey'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  layers: Layers,
  eye: ScanEye,
  wrench: Wrench,
  users: Users,
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-border bg-white py-20 sm:py-24"
    >
      <div className="subtle-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, frameworks & domains"
          description="Capabilities grounded in my coursework, portfolio projects, and public GitHub repositories."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconKey]
            return (
              <Reveal key={group.title} delay={index}>
                <div className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue transition-transform duration-300 group-hover:scale-105 group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground/90 transition-colors hover:border-accent-blue/45 hover:bg-accent-blue/5 hover:text-accent-blue"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
