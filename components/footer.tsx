import { NAV_LINKS, SOCIALS } from '@/lib/data'

export function Footer() {
  return (
    <footer className="surface-navy border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-xs font-bold tracking-wider text-white">
              AM
            </span>
            <div>
              <p className="text-sm font-bold text-white">Abdul Moiz</p>
              <p className="text-xs text-slate-400">
                AI/ML Engineer &amp; AI Enthusiast
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent-teal/60 hover:text-white"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Abdul Moiz. All rights reserved.</p>
          <p>Hosted on GitHub Pages · Projects synced live from GitHub</p>
        </div>
      </div>
    </footer>
  )
}
