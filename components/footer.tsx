import { NAV_LINKS, SOCIALS } from '@/lib/data'

export function Footer() {
  return (
    <footer className="relative border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center justify-center gap-2 md:justify-start">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand via-brand-indigo to-brand-purple text-sm font-bold text-white">
                AM
              </span>
              <span className="text-lg font-bold">Abdul Moiz</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Building intelligent solutions with Artificial Intelligence.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground transition-all hover:-translate-y-1 hover:border-brand-indigo hover:text-foreground"
              >
                <social.icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          &copy; 2026 Abdul Moiz. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
