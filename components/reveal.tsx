'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: Math.min(i * 0.06, 0.36),
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </MotionTag>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'center',
}: {
  eyebrow: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
}) {
  const isDark = tone === 'dark'
  return (
    <div
      className={
        align === 'center'
          ? 'mx-auto mb-12 max-w-2xl text-center'
          : 'mb-10 max-w-2xl text-left'
      }
    >
      <Reveal>
        <span
          className={
            isDark
              ? 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-accent-teal'
              : 'inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-accent-blue shadow-xs'
          }
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={1}>
        <h2
          className={`mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl ${
            isDark ? 'text-white' : 'text-foreground'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={2}>
          <p
            className={`mt-3.5 text-pretty text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-muted-foreground'
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
