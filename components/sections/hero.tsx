'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, FileText, FolderGit2, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { buttonVariants } from '@/components/ui/button'
import { NeuralBackground } from '@/components/neural-background'
import { TypingText } from '@/components/typing-text'
import { SOCIALS } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <NeuralBackground />
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-brand-purple/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-indigo" />
            Available for AI collaborations & internships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">Abdul Moiz</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 min-h-[2rem] text-lg font-medium sm:text-xl"
          >
            <TypingText
              phrases={[
                'AI Enthusiast',
                'Future Machine Learning Engineer',
                'Deep Learning Explorer',
              ]}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground md:mx-0"
          >
            I am an Artificial Intelligence student passionate about Machine
            Learning, Deep Learning, NLP, and Generative AI. I enjoy transforming
            ideas into intelligent applications while continuously exploring modern
            AI technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-11 px-6 text-sm animated-gradient bg-gradient-to-r from-brand via-brand-indigo to-brand-purple text-white hover:opacity-90',
              )}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#projects"
              className={cn(buttonVariants({ size: 'lg', variant: 'secondary' }), 'h-11 px-6 text-sm')}
            >
              <FolderGit2 className="mr-2 h-4 w-4" />
              View Projects
            </a>
            <a
              href="#contact"
              className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'h-11 px-6 text-sm')}
            >
              <FileText className="mr-2 h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-3 md:justify-start"
          >
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground transition-all hover:-translate-y-1 hover:border-brand-indigo hover:text-foreground"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="animate-float relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-brand via-brand-indigo to-brand-purple opacity-30 blur-2xl" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/10 p-1.5 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand via-brand-indigo to-brand-purple opacity-60" />
              <Image
                src="/abdul-moiz.png"
                alt="Abdul Moiz"
                width={360}
                height={360}
                priority
                className="relative h-full w-full rounded-full object-cover"
              />
            </div>
            <motion.span
              className="absolute -right-2 top-8 rounded-full border border-border glass px-3 py-1.5 text-xs font-medium"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Deep Learning
            </motion.span>
            <motion.span
              className="absolute -left-4 bottom-12 rounded-full border border-border glass px-3 py-1.5 text-xs font-medium"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Generative AI
            </motion.span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground md:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
