import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { Logo } from '../Logo'
import { buttonClasses } from '../ui/buttonStyles'
import { getWhatsAppLink, WHATSAPP_DISPLAY } from '../../config/contact'
import { affidavitServices, AFFIDAVIT_TURNAROUND } from '../../data/services'

const shortName = (name: string) => name.replace(/^Affidavit (of|for) /, '')

const serviceLinks = [
  { to: '/affidavit', label: 'Request an affidavit' },
  { to: '/newspaper', label: 'Newspaper publication' },
  { to: '/track', label: 'Track a request' },
  { to: '/#download', label: 'Download a document' },
]

const legalLinks = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
]

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-300">
      {children}
    </h3>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white print:hidden">
      <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-electric-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-[24rem] w-[24rem] rounded-full bg-indigo-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-fade-b" />
      <div className="pointer-events-none absolute inset-0 bg-noise" />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="compact" tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Genuine affidavits and newspaper publications — requested from your phone,
              delivered electronically across Nigeria. Affidavits ready in {AFFIDAVIT_TURNAROUND}.
            </p>

            <div className="mt-8 max-w-sm rounded-3xl border-gradient glass-dark p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#25D366] shadow-glow-green">
                  <MessageCircle className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ink bg-green-300" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Talk to a real person</p>
                  <p className="font-mono text-xs text-white/55">{WHATSAPP_DISPLAY}</p>
                </div>
              </div>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'whatsapp', size: 'md', className: 'mt-4 w-full' })}
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Services</FooterHeading>
            <ul className="space-y-3 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/65 transition-colors hover:text-electric-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <FooterHeading>Affidavit types</FooterHeading>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {affidavitServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/affidavit?service=${service.id}`}
                    className="text-white/65 transition-colors hover:text-electric-200"
                  >
                    {shortName(service.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Legal</FooterHeading>
            <ul className="space-y-3 text-sm">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/65 transition-colors hover:text-electric-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-white/45">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-300" />
              Personal data handled in line with the Nigeria Data Protection Act 2023.
            </p>
          </div>
        </div>

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-3 py-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Paddimi Multi Concepts. All rights reserved.</p>
          <p className="font-mono">Built by timzdigital</p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none relative -mb-[4vw] select-none overflow-hidden">
        <p
          className="text-center font-display text-[21vw] font-extrabold leading-[0.8] tracking-tight text-transparent"
          style={{ WebkitTextStroke: '1px rgb(255 255 255 / 0.09)' }}
        >
          PADDIMI
        </p>
      </div>
    </footer>
  )
}
