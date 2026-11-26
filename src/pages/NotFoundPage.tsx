import { Link } from 'react-router-dom'
import { ArrowRight, Home, Search, Download, Newspaper, MessageCircle } from 'lucide-react'
import { buttonClasses } from '../components/ui/buttonStyles'
import { getWhatsAppLink } from '../config/contact'

const quickLinks = [
  { to: '/track', label: 'Track a request', icon: Search },
  { to: '/#download', label: 'Download a document', icon: Download },
  { to: '/newspaper', label: 'Newspaper publication', icon: Newspaper },
]

export function NotFoundPage() {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-aurora pb-20 pt-32 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
      <div className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-80 w-80 animate-aurora rounded-full bg-electric-600/30 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-96 w-96 animate-aurora rounded-full bg-electric-400/20 blur-3xl"
        style={{ animationDelay: '-6s' }}
      />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p
          aria-hidden
          className="font-display text-[9rem] font-extrabold leading-none tracking-tighter text-gradient-aurora animate-gradient-pan sm:text-[13rem]"
        >
          404
        </p>
        <h1 className="mt-2 animate-fade-up text-3xl font-semibold leading-tight text-balance sm:text-5xl" style={{ animationDelay: '80ms' }}>
          This page took <span className="accent text-gradient-sky">the day off.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md animate-fade-up text-white/60" style={{ animationDelay: '160ms' }}>
          The link may be broken or the page may have moved. Let&apos;s get you back to sorting your paperwork.
        </p>

        <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
          <Link to="/" className={buttonClasses({ variant: 'light', size: 'lg', className: 'w-full sm:w-auto' })}>
            <Home className="h-4 w-4" />
            Back to home
          </Link>
          <Link to="/affidavit" className={buttonClasses({ variant: 'glass', size: 'lg', className: 'w-full sm:w-auto' })}>
            Start an affidavit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-12 flex animate-fade-up flex-wrap items-center justify-center gap-2" style={{ animationDelay: '320ms' }}>
          {quickLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-white/75 ring-1 ring-white/10 transition hover:bg-white/12 hover:text-white"
              >
                <link.icon className="h-4 w-4 text-electric-300" />
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-white/75 ring-1 ring-white/10 transition hover:bg-[#25D366] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
