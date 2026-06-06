import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Globe, MessageCircle, Share2, Mail, MapPin, Phone } from 'lucide-react'

const footerNav = [
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { href: '/services', label: 'AI Development' },
      { href: '/services', label: 'Web Development' },
      { href: '/services', label: 'Mobile Apps' },
      { href: '/services', label: 'Cybersecurity' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/portal', label: 'Client Portal' },
      { href: '/portal', label: 'Login' },
      { href: '/portal', label: 'Register' },
      { href: '/contact', label: 'Request a Quote' },
    ],
  },
]

const socials = [
  { href: '#', label: 'X / Twitter', icon: Share2 },
  { href: '#', label: 'LinkedIn', icon: Globe },
  { href: '#', label: 'Community', icon: MessageCircle },
]

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Innovation at the Peak of Light. We empower businesses,
              organizations, and individuals through innovative technology
              solutions that drive growth and transformation.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" /> hello@lumivex.ai
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" /> +1 (555) 012-3456
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Remote-first · Global
              </span>
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Lumivex AI. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
