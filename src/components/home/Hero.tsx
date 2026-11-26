import { Link } from 'react-router-dom'
import {
  ArrowRight, Newspaper, ShieldCheck, Wallet, KeyRound, CheckCircle2, Sparkles, Lock,
} from 'lucide-react'
import { buttonClasses } from '../ui/buttonStyles'
import {
  affidavitServices, newspaperServices, formatNaira, COVERED_STATES,
  AFFIDAVIT_TURNAROUND, NEWSPAPER_TURNAROUND, AFFIDAVIT_STATE_PRICES, CODE_VALIDITY,
} from '../../data/services'

const minAffidavitPrice = Math.min(...Object.values(AFFIDAVIT_STATE_PRICES))
const [affidavitN, affidavitUnit] = AFFIDAVIT_TURNAROUND.split(' ')
const [newspaperN, newspaperUnit] = NEWSPAPER_TURNAROUND.split(' ')

const trust = [
  { icon: Wallet, title: `From ${formatNaira(minAffidavitPrice)}`, sub: 'per affidavit' },
  { icon: ShieldCheck, title: 'Secure checkout', sub: 'Card · Transfer · USSD' },
  { icon: KeyRound, title: `${CODE_VALIDITY} access`, sub: 'Re-download anytime' },
]

const stats = [
  { value: String(affidavitServices.length), unit: '', label: 'Affidavit types' },
  { value: String(newspaperServices.length), unit: '', label: 'Publication types' },
  { value: affidavitN, unit: affidavitUnit, label: 'Affidavit turnaround' },
  { value: newspaperN, unit: newspaperUnit, label: 'Publication turnaround' },
]

/** A sample redemption code purely for the illustration. */
const SAMPLE_CODE = 'P4DM'

function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[560px] animate-fade-up lg:ml-auto lg:mr-0"
      style={{ animationDelay: '220ms' }}
    >
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-tr from-violet-600/35 via-gold-400/20 to-green-500/40 blur-3xl" />

      {/* App window */}
      <div className="relative rounded-[2rem] border-gradient bg-ink-2/80 p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] backdrop-blur">
        <div className="flex items-center justify-between px-3 pb-2.5 pt-1.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-300/70" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[10px] text-white/55">
            <Lock className="h-3 w-3 text-green-300" />
            secure checkout
          </div>
          <div className="w-12" />
        </div>

        <div className="relative overflow-hidden rounded-[1.5rem] bg-black">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/hero-image.jpg"
            aria-label="A professional signing a legal document"
            className="aspect-[4/3] w-full object-cover object-center"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-transparent via-gold-200/20 to-transparent" />

          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl glass-dark px-4 py-3 sm:inset-x-4 sm:bottom-4">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-200/80">Now preparing</p>
              <p className="truncate text-sm font-semibold text-white">Affidavit of Change of Name</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-gold-300 to-green-300" />
              </div>
              <span className="font-mono text-[11px] text-white/70">75%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating: redemption code */}
      <div className="absolute -right-2 -top-10 rotate-[4deg] sm:-right-6">
        <div className="animate-float rounded-2xl bg-white p-3.5 text-ink shadow-lift sm:p-4">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">Your code</p>
          <div className="mt-2 flex gap-1.5">
            {SAMPLE_CODE.split('').map((c) => (
              <span
                key={c}
                className="flex h-8 w-7 items-center justify-center rounded-lg bg-brand-50 font-mono text-base font-bold text-brand-600 ring-1 ring-brand-100 sm:h-9 sm:w-8 sm:text-lg"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating: payment confirmed */}
      <div className="absolute -bottom-14 -left-2 -rotate-[3deg] sm:-left-10">
        <div
          className="flex animate-float-slow items-center gap-3 rounded-2xl glass-light p-3 pr-5 text-ink shadow-lift"
          style={{ animationDelay: '-3s' }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-white shadow-glow-green">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">Payment confirmed</p>
            <p className="text-xs text-muted">Code sent to your inbox</p>
          </div>
        </div>
      </div>

      {/* Floating: turnaround */}
      <div className="absolute -right-8 bottom-28 hidden xl:block">
        <div
          className="flex animate-float items-center gap-2 rounded-full gradient-gold px-4 py-2 text-sm font-bold text-ink shadow-glow-gold"
          style={{ animationDelay: '-1.5s' }}
        >
          <Sparkles className="h-4 w-4" />
          Ready in {AFFIDAVIT_TURNAROUND}
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-aurora text-white">
      <div className="pointer-events-none absolute -left-40 top-24 -z-10 h-[32rem] w-[32rem] animate-aurora rounded-full bg-violet-600/30 blur-[110px]" />
      <div
        className="pointer-events-none absolute -right-40 -top-24 -z-10 h-[34rem] w-[34rem] animate-aurora rounded-full bg-gold-400/20 blur-[120px]"
        style={{ animationDelay: '-5s' }}
      />
      <div
        className="pointer-events-none absolute -bottom-56 left-1/3 -z-10 h-[30rem] w-[30rem] animate-aurora rounded-full bg-green-500/60 blur-[120px]"
        style={{ animationDelay: '-9s' }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <Link
              to="/affidavit"
              className="group inline-flex max-w-full animate-fade-up items-center gap-3 rounded-full glass-dark py-1.5 pl-1.5 pr-4 text-[13px] transition hover:border-white/25"
            >
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-400/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-green-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-300" />
                </span>
                Live
              </span>
              <span className="truncate text-white/80">
                {COVERED_STATES.join(' · ')}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/50 transition group-hover:translate-x-0.5 group-hover:text-gold-300" />
            </Link>

            <h1
              className="mt-8 animate-fade-up text-[2.9rem] font-bold leading-[0.98] text-balance sm:text-6xl lg:text-[4.75rem]"
              style={{ animationDelay: '80ms' }}
            >
              Genuine affidavits,{' '}
              <span className="accent animate-gradient-pan text-gradient-gold">minus the queue.</span>
            </h1>

            <p
              className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/65 text-pretty"
              style={{ animationDelay: '160ms' }}
            >
              Request sworn affidavits and newspaper publications from your phone. No account,
              no office visits — fill in your details, pay securely, and download with your
              redemption code.
            </p>

            <div
              className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '240ms' }}
            >
              <Link to="/affidavit" className={buttonClasses({ variant: 'gold', size: 'xl', className: 'shine-auto' })}>
                Start my affidavit
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
              <Link to="/newspaper" className={buttonClasses({ variant: 'glass', size: 'xl' })}>
                <Newspaper className="h-5 w-5 text-gold-300" />
                Publish a notice
              </Link>
            </div>

            <p className="mt-5 animate-fade-up text-sm text-white/50" style={{ animationDelay: '300ms' }}>
              Already paid?{' '}
              <Link
                to="/#download"
                className="font-semibold text-gold-200 underline decoration-gold-300/40 underline-offset-4 transition hover:decoration-gold-300"
              >
                Redeem your code →
              </Link>
            </p>

            <ul
              className="mt-10 grid max-w-xl animate-fade-up grid-cols-2 gap-4 sm:grid-cols-3"
              style={{ animationDelay: '360ms' }}
            >
              {trust.map((item) => (
                <li key={item.title} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-300/15 text-gold-300 ring-1 ring-gold-300/20">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className="block text-xs text-white/50">{item.sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </div>

        <dl className="mt-24 grid grid-cols-2 overflow-hidden rounded-3xl border-gradient glass-dark md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-6 py-7 text-center sm:py-8 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${i >= 2 ? 'border-t border-white/10 md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{stat.value}</span>
                {stat.unit && <span className="ml-1.5 accent text-2xl text-gold-200 sm:text-3xl">{stat.unit}</span>}
                <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
