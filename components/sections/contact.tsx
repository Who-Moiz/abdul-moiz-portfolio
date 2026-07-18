'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import {
  GithubIcon,
  HuggingFaceIcon,
  LinkedinIcon,
} from '@/components/brand-icons'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Reveal, SectionHeading } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CONTACT } from '@/lib/data'

const infoItems = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'in/whomoiz', href: CONTACT.linkedin },
  { icon: GithubIcon, label: 'GitHub', value: 'Who-Moiz', href: CONTACT.github },
  { icon: HuggingFaceIcon, label: 'Hugging Face', value: 'Who-Moiz', href: CONTACT.huggingface },
  { icon: MapPin, label: 'Location', value: CONTACT.location },
]

export function Contact() {
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const subject = String(data.get('subject') || '')
    const message = String(data.get('message') || '')

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${body}`

    setTimeout(() => {
      window.location.href = mailto
      toast.success('Opening your email client', {
        description: "Thanks for reaching out — I'll get back to you soon!",
      })
      setSubmitting(false)
      form.reset()
    }, 600)
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-72 -translate-y-1/2 bg-gradient-to-r from-transparent via-brand-indigo/5 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something intelligent"
          description="Have a project, opportunity, or idea? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="grid h-full gap-4">
              {infoItems.map((item) => {
                const content = (
                  <Card className="gradient-border flex items-center gap-4 border-border bg-card/60 p-4 transition-transform hover:-translate-y-0.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-purple/20 text-brand-indigo">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-medium">{item.value}</p>
                    </div>
                  </Card>
                )
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={1} className="lg:col-span-3">
            <Card className="gradient-border border-border bg-card/60 p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me a little about your idea..."
                    rows={5}
                    required
                  />
                </div>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full animated-gradient bg-gradient-to-r from-brand via-brand-indigo to-brand-purple text-white hover:opacity-90"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </motion.div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
