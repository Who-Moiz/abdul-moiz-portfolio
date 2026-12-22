'use client'

import { ArrowUpRight, FileText, Mail, MapPin, Phone } from 'lucide-react'
import {
  GithubIcon,
  HuggingFaceIcon,
  LinkedinIcon,
} from '@/components/brand-icons'
import { Reveal, SectionHeading } from '@/components/reveal'
import { CONTACT } from '@/lib/data'
import { withBasePath } from '@/lib/site'

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/Who-Moiz',
    href: CONTACT.github,
    external: true,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/whomoiz',
    href: CONTACT.linkedin,
    external: true,
  },
  {
    icon: HuggingFaceIcon,
    label: 'Hugging Face',
    value: 'huggingface.co/Who-Moiz',
    href: CONTACT.huggingface,
    external: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, '')}`,
    external: false,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: CONTACT.location,
    href: null,
    external: false,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="surface-navy relative overflow-hidden py-20 sm:py-24"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent-teal/15 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          tone="dark"
          eyebrow="Contact"
          title="Let's build something intelligent"
          description="Open to AI/ML internships, research collaborations, and software engineering opportunities. Reach out directly through any verified channel below."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactItems.map((item, idx) => {
            const inner = (
              <div className="navy-card group flex h-full items-center gap-4 rounded-2xl p-5 backdrop-blur-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-accent-teal/45 hover:bg-white/8">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/18 text-accent-teal transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
                {item.href && (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-teal" />
                )}
              </div>
            )

            return (
              <Reveal key={item.label} delay={idx}>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="block h-full"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={2} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              Send an Email
            </a>
            <a
              href={withBasePath('/Abdul_Moiz_Resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/14"
            >
              <FileText className="h-4 w-4 text-accent-teal" />
              Download Resume (PDF)
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
