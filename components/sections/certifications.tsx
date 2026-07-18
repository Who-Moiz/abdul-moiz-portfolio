'use client'

import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Card } from '@/components/ui/card'

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & achievements"
          description="Certifications and specialized training will be showcased here as my AI journey grows."
        />

        <Reveal>
          <Card className="gradient-border relative flex flex-col items-center overflow-hidden border border-dashed border-border bg-card/40 px-6 py-16 text-center">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-brand-purple/5" />
            <motion.span
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand via-brand-indigo to-brand-purple text-white"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <Award className="h-8 w-8" />
            </motion.span>
            <p className="mt-6 text-xl font-semibold">Coming Soon</p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              I&apos;m actively pursuing certifications in Machine Learning and
              Deep Learning. Check back soon to see them featured here.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
