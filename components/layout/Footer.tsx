import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook, Linkedin, Youtube, Github } from 'lucide-react'

const solutions = [
  'High-Converting Web Systems',
  'Mobile Applications',
  'Automations & Workflows',
  'Custom Management Systems',
  'Tailored Business Software',
  'AI Consulting & Integration',
]

const companyLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Case Studies', href: '/work' },
  { label: 'Free Tools', href: '/tools' },
  { label: 'Free Downloads', href: '/free' },
  { label: 'LinkedIn Wrapped', href: '/wrapped' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Events & Webinars', href: '/events' },
  { label: 'Academy', href: '/academy' },
  { label: 'Plan My Project', href: '/plan' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Privacy Policy', href: '/privacy' },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marveldevelops', icon: Linkedin },
  { label: 'X', href: 'https://x.com/marveldevelops_', icon: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { label: 'Instagram', href: 'https://instagram.com/marvel.develops', icon: Instagram },
  { label: 'Substack', href: 'https://marveldevelops.substack.com', icon: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
    </svg>
  )},
  { label: 'Facebook', href: 'https://facebook.com/marveldevelops', icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com/@marveldevelops', icon: Youtube },
  { label: 'TikTok', href: 'https://tiktok.com/@marveldevelops', icon: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.8a8.18 8.18 0 0 0 3.76.97V6.69z"/>
    </svg>
  )},
  { label: 'Threads', href: 'https://www.threads.net/@marvel.develops', icon: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z"/>
    </svg>
  )},
  { label: 'GitHub', href: 'https://github.com/DevMarvellous', icon: Github },
]

export function Footer() {
  return (
    <footer className="bg-navy-deep">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] py-16 lg:px-[var(--container-pad-desktop)] lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-6 inline-flex items-center gap-2 py-1.5 transition-opacity hover:opacity-80">
              <Image
                src="/brand-logo.svg"
                alt="Brand Symbol"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="font-display text-2xl font-black tracking-tight text-white">
                Marvel Develops
              </span>
            </Link>
            <div className="space-y-2 font-sans text-sm text-text-white-muted">
              <p>marveldevelops.com</p>
              <p>marvel@marveldevelops.com</p>
              <p>+234 903 089 1731</p>
              <p>Ede, Osun State, Nigeria</p>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-gold">
              <span className="text-gold">&#9670;</span> Solutions
            </h4>
            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item}>
                  <span className="font-sans text-sm text-text-white-muted transition-all duration-200 hover:translate-x-1 hover:text-white inline-block">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-gold">
              <span className="text-gold">&#9670;</span> Explore
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-text-white-muted transition-all duration-200 hover:translate-x-1 hover:text-white inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-gold">
              <span className="text-gold">&#9670;</span> Connect
            </h4>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-text-white-muted transition-colors duration-200 hover:bg-white/10 hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <a
              href="https://wa.me/marvel_develops"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 text-whatsapp transition-opacity hover:opacity-80"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="font-sans text-sm">+234 903 089 1731</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-dark">
        <div className="mx-auto flex max-w-[var(--container-max)] flex-col items-center justify-between gap-4 px-[var(--container-pad-mobile)] py-6 lg:flex-row lg:px-[var(--container-pad-desktop)]">
          <p className="font-mono text-[11px] text-text-white-muted/40">
            &copy; 2026 Marvel Develops &middot; Ede, Osun State, Nigeria
          </p>

          <div className="flex items-center gap-4 font-mono text-[11px] text-text-white-muted/40">
            <Link href="/privacy" className="py-2 inline-block transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span>&middot;</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
