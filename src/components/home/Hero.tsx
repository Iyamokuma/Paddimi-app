import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { HeroCommand } from './HeroCommand'
import { AFFIDAVIT_TURNAROUND } from '../../data/services'

export function Hero() {
  return (
    <section className="relative isolate z-20 overflow-x-clip text-white">
      {/* Calm plum sky that fades into the page */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-horizon">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16 pt-32 text-center sm:px-6 sm:pb-20 sm:pt-40 lg:pt-44">
        <Link
          to="/affidavit?service=customized-affidavit"
          className="group inline-flex max-w-full animate-blur-in items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] py-1 pl-1 pr-3.5 text-[13px] text-white/80 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10 sm:text-sm"
        >
          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-600">
            New
          </span>
          <span className="truncate">Customized affidavits — any wording you need</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1
          className="mx-auto mt-8 max-w-4xl animate-blur-in text-[3rem] font-medium leading-[0.98] tracking-[-0.026em] text-balance sm:mt-10 sm:text-7xl lg:text-[5.5rem]"
          style={{ animationDelay: '90ms' }}
        >
          Your affidavit,
          <br />
          <span className="accent text-gradient-light">
            ready in <span className="whitespace-nowrap">{AFFIDAVIT_TURNAROUND}</span>
          </span>
        </h1>

        <p
          className="mx-auto mt-7 max-w-xl animate-blur-in text-base leading-relaxed text-white/70 text-pretty sm:text-lg"
          style={{ animationDelay: '180ms' }}
        >
          Affidavits and newspaper notices, done online. Tell us what you need, pay securely,
          and download your document with a code.
        </p>

        <div className="relative z-30 mt-10 animate-blur-in sm:mt-12" style={{ animationDelay: '270ms' }}>
          <HeroCommand />
        </div>

        <p className="mt-6 animate-blur-in text-sm text-ink/55" style={{ animationDelay: '340ms' }}>
          Already paid?{' '}
          <Link to="/#download" className="font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition hover:decoration-ink">
            Redeem your code
          </Link>
          <span className="mx-2 text-ink/25">·</span>
          <Link to="/track" className="font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition hover:decoration-ink">
            Track a request
          </Link>
        </p>
      </div>
    </section>
  )
}
