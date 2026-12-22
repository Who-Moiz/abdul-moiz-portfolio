'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '@/lib/data'
import { withBasePath } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/80 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-b border-white/10 bg-navy/85 backdrop-blur-md',
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#home"
          className={cn(
            'flex items-center gap-2.5 text-base font-bold tracking-tight transition-colors',
            scrolled ? 'text-foreground' : 'text-white',
          )}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-xs font-bold tracking-wider text-white shadow-sm">
            AM
          </span>
          <span className="hidden sm:inline">Abdul Moiz</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors',
                    scrolled
                      ? isActive
                        ? 'text-accent-blue'
                        : 'text-muted-foreground hover:text-foreground'
                      : isActive
                        ? 'text-white'
                        : 'text-slate-300 hover:text-white',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-brand-gradient"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={withBasePath('/Abdul_Moiz_Resume.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'hidden items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all sm:inline-flex',
              scrolled
                ? 'border-border bg-background text-foreground hover:border-accent-blue/50 hover:text-accent-blue'
                : 'border-white/20 bg-white/10 text-white hover:bg-white/18',
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors md:hidden',
              scrolled
                ? 'border-border bg-white text-foreground hover:bg-secondary'
                : 'border-white/15 bg-white/10 text-white hover:bg-white/20',
            )}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={cn(
              'overflow-hidden border-t md:hidden',
              scrolled
                ? 'border-border bg-white'
                : 'border-white/10 bg-navy',
            )}
          >
            <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
                        scrolled
                          ? isActive
                            ? 'bg-accent-blue/10 text-accent-blue'
                            : 'text-foreground hover:bg-secondary'
                          : isActive
                            ? 'bg-white/12 text-white'
                            : 'text-slate-300 hover:bg-white/8 hover:text-white',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
              <li className="pt-1">
                <a
                  href={withBasePath('/Abdul_Moiz_Resume.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <FileText className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
