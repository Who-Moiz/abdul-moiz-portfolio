'use client'

import { motion } from 'framer-motion'
import { Code2, Cpu, Wrench, Bot, Users } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Card } from '@/components/ui/card'
import { SKILL_GROUPS } from '@/lib/data'

const ICONS = [Code2, Cpu, Wrench, Bot, Users]

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-72 -translate-y-1/2 bg-gradient-to-r from-transparent via-brand-indigo/5 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="My technical toolbox"
          description="A blend of programming fundamentals, AI expertise, and the tools I use to build and experiment every day."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = ICONS[gi % ICONS.length]
            return (
              <Reveal key={group.title} delay={gi}>
                <Card className="gradient-border h-full border-border bg-card/60 p-6 transition-transform hover:-translate-y-1">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand/20 to-brand-purple/20 text-brand-indigo">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.04 }}
                        whileHover={{ scale: 1.06 }}
                        className="cursor-default rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-sm font-medium text-foreground/90 transition-colors hover:border-brand-indigo hover:text-foreground"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
