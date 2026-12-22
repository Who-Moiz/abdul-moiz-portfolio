'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText, FolderGit2, Mail, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { HIGHLIGHT_METRICS, SOCIALS } from '@/lib/data'
import { withBasePath } from '@/lib/site'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  return (
    <section
      id="home"
      className="surface-navy relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle architectural grid & ambient gradient orbs */}
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-accent-blue/20 blur-[100px] animate-float-alt" />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-accent-teal/16 blur-[110px] animate-float-alt"
        style={{ animationDelay: '-4s' }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-accent-teal" />
              <span>Available for AI internships &amp; collaborations</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Abdul Moiz
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              <span className="text-brand-gradient">
                AI/ML Engineer &amp; AI Enthusiast
              </span>
            </motion.p>

            <motion.p
              variants={item}
              className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0"
            >
              Artificial Intelligence student at UMT Lahore focused on Machine
              Learning, Deep Learning, Computer Vision, NLP, and Generative AI.
              I build practical, research-informed software that turns ideas into
              intelligent systems.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                <FolderGit2 className="h-4 w-4" />
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/14"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
              <a
                href={withBasePath('/Abdul_Moiz_Resume.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-transparent px-4 text-sm font-medium text-slate-200 transition-colors hover:text-white"
              >
                <FileText className="h-4 w-4 text-accent-teal" />
                Resume PDF
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex items-center justify-center gap-2.5 lg:justify-start"
            >
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent-teal/60 hover:bg-white/12 hover:text-white"
                >
                  <social.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative animate-float-slow">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-accent-blue/30 via-transparent to-accent-teal/30 blur-2xl" />
              <div className="relative h-64 w-64 overflow-hidden rounded-[2rem] border border-white/20 bg-navy-elevated p-2 shadow-2xl sm:h-76 sm:w-76 lg:h-84 lg:w-84">
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-navy">
                  <Image
                    src={withBasePath('/abdul-moiz.png')}
                    alt="Portrait of Abdul Moiz"
                    width={420}
                    height={420}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="absolute -bottom-3 -left-3 hidden rounded-xl border border-white/15 bg-navy-elevated/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:flex sm:items-center sm:gap-2">
                <Sparkles className="h-4 w-4 text-accent-teal" />
                <span className="text-xs font-semibold text-white">Computer Vision &amp; DL</span>
              </div>

              <div className="absolute -right-3 top-6 hidden rounded-xl border border-white/15 bg-navy-elevated/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:block">
                <span className="font-mono text-xs font-medium text-slate-200">@Who-Moiz</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom quick stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {HIGHLIGHT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="navy-card rounded-2xl px-4 py-3.5 text-center backdrop-blur-sm sm:px-5 sm:py-4 sm:text-left"
            >
              <p className="font-display text-lg font-bold text-white sm:text-xl">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-400 transition-colors hover:text-white lg:inline-flex"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
