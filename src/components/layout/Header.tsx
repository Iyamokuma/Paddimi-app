import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { cn } from '../../lib/utils'
import { buttonClasses } from '../ui/buttonStyles'
import { Logo } from '../Logo'
import { getWhatsAppLink, WHATSAPP_DISPLAY } from '../../config/contact'

const navLinks = [
  { to: '/affidavit', label: 'Affidavits', hint: 'Sworn in 15 minutes' },
  { to: '/newspaper', label: 'Publications', hint: 'Newspaper notices' },
  { to: '/track', label: 'Track', hint: 'Check your status' },
  { to: '/#download', label: 'Download', hint: 'Redeem your code', hash: true },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll + allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const close = () => setMobileOpen(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 print:hidden">
        <div
          className={cn(
            'mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full border pl-3 pr-2 transition-all duration-500 ease-spring sm:pl-4',
            scrolled
              ? 'border-white/10 bg-ink/80 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)] backdrop-blur-xl'
              : 'border-transparent bg-transparent',
          )}
        >
          <Logo variant="compact" tone="light" />

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white/[0.04] p-1 ring-1 ring-white/10 lg:flex">
            {navLinks.map((link) =>
              link.hash ? (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/8 hover:text-white"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                      isActive
                        ? 'bg-white text-ink shadow-[0_6px_16px_-6px_rgb(255_255_255/0.4)]'
                        : 'text-white/70 hover:bg-white/8 hover:text-white',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
              className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 ring-1 ring-white/15 transition hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <Link to="/affidavit" className={buttonClasses({ variant: 'gold', size: 'md' })}>
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white ring-1 ring-white/15 transition hover:bg-white/15 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-aurora text-white lg:hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
          <div className="pointer-events-none absolute inset-0 bg-noise" />

          <div className="relative flex items-center justify-between px-6 pt-6">
            <Logo variant="compact" tone="light" />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative mt-10 flex flex-col px-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={close}
                style={{ animationDelay: `${80 + i * 70}ms` }}
                className="group flex animate-fade-up items-center justify-between border-b border-white/10 py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-gold-300">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-4xl font-semibold tracking-tight">{link.label}</span>
                    <span className="mt-1 block text-sm text-white/50">{link.hint}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-6 w-6 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300" />
              </Link>
            ))}
          </nav>

          <div
            className="relative mt-auto animate-fade-up space-y-3 px-6 pb-10 pt-10"
            style={{ animationDelay: '400ms' }}
          >
            <Link to="/affidavit" onClick={close} className={buttonClasses({ variant: 'gold', size: 'xl', className: 'w-full' })}>
              Start my affidavit
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'glass', size: 'xl', className: 'w-full' })}
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
