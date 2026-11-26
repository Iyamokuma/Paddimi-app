import { Link } from 'react-router-dom'
import {
  CreditCard, Landmark, Hash, ShieldCheck, ArrowUpRight, MessageCircle, Check, UserX,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { getWhatsAppLink } from '../../config/contact'
import {
  AFFIDAVIT_TURNAROUND, CODE_VALIDITY, AFFIDAVIT_STATE_PRICES, formatNaira,
} from '../../data/services'

const [turnN, turnUnit] = AFFIDAVIT_TURNAROUND.split(' ')
const samplePrice = formatNaira(AFFIDAVIT_STATE_PRICES.Rivers ?? Math.min(...Object.values(AFFIDAVIT_STATE_PRICES)))

/** Decorative phone mock of the request flow. */
function PhoneMock() {
  return (
    <div className="relative mx-auto w-[260px] rotate-[4deg] rounded-[2.4rem] bg-ink p-2.5 shadow-[0_40px_60px_-30px_rgb(13_7_22/0.8)] transition-transform duration-700 ease-spring group-hover:rotate-0">
      <div className="rounded-[2rem] bg-surface p-4">
        <div className="mx-auto h-1.5 w-16 rounded-full bg-ink/10" />
        <div className="mt-4 flex items-center gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i < 3 ? 'bg-brand-400' : 'bg-brand-100'}`} />
          ))}
        </div>
        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Step 3 of 5</p>
        <p className="mt-1 font-display text-base font-semibold leading-tight text-foreground">Change of Name</p>
        <div className="mt-4 space-y-2.5">
          {['Old name', 'New name', 'Reason'].map((label, i) => (
            <div key={label} className="rounded-xl border border-border bg-white px-3 py-2">
              <p className="text-[9px] font-semibold text-muted">{label}</p>
              <div className={`mt-1 h-2 rounded-full ${i === 2 ? 'w-1/3 bg-brand-200' : 'w-2/3 bg-brand-100'}`} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-1.5 rounded-full gradient-electric py-2.5 text-xs font-bold text-white">
          Pay {samplePrice}
        </div>
      </div>
    </div>
  )
}

/** Circular "15 minutes" progress ring. */
function TimerRing() {
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="timer-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c9d8ff" />
            <stop offset="100%" stopColor="#3563f5" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke="url(#timer-grad)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * 0.25}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-bold leading-none">{turnN}</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">{turnUnit}</span>
      </div>
    </div>
  )
}

export function WhyPaddimi() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why Paddimi"
            title={<>Legal paperwork that <span className="accent text-gradient-brand">feels like an app.</span></>}
            description="We took the queue, the waiting room and the back-and-forth out of getting an affidavit."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-6 lg:grid-rows-[auto_auto_auto]">
          {/* A — no account */}
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-electric-50 p-8 sm:p-10 lg:flex-row lg:items-center lg:gap-6">
              <div className="pointer-events-none absolute inset-0 bg-dots-light opacity-50 mask-radial" />
              <div className="relative lg:max-w-[55%]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-electric-300">
                  <UserX className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                  No account. No queue. <span className="accent text-gradient-brand">No office visit.</span>
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  Just your email address — add a phone number if you'd like SMS updates too. Every form
                  asks only for what your affidavit actually needs.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm font-medium">
                  {['Guided step-by-step forms', 'Snap your passport photo with your phone', 'Live order summary before you pay'].map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-10 lg:mt-0 lg:flex-1">
                <PhoneMock />
              </div>
            </div>
          </Reveal>

          {/* B — turnaround */}
          <Reveal className="lg:col-span-2" delay={100}>
            <div className="relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-[2rem] bg-ink p-7 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-electric-500/50 blur-3xl" />
              <div className="relative">
                <h3 className="text-2xl font-bold leading-tight">Ready in a <span className="accent text-gradient-sky">tea break.</span></h3>
                <p className="mt-2 text-sm text-white/55">Sworn affidavits, typically {AFFIDAVIT_TURNAROUND} after payment.</p>
              </div>
              <div className="relative shrink-0"><TimerRing /></div>
            </div>
          </Reveal>

          {/* C — payments */}
          <Reveal className="lg:col-span-2" delay={160}>
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-border bg-white p-7 shadow-soft">
              <div>
                <h3 className="text-2xl font-bold leading-tight">Pay your way</h3>
                <p className="mt-2 text-sm text-muted">Secure checkout with trusted Nigerian payment partners.</p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {[
                  { icon: CreditCard, label: 'Card' },
                  { icon: Landmark, label: 'Bank transfer' },
                  { icon: Hash, label: 'USSD' },
                ].map((m) => (
                  <li key={m.label} className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-2 text-sm font-semibold text-brand-600 ring-1 ring-brand-100">
                    <m.icon className="h-4 w-4" />
                    {m.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* D — code validity */}
          <Reveal className="lg:col-span-2" delay={80}>
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-br from-electric-100 to-electric-50 p-7 ring-1 ring-electric-200">
              <div className="flex gap-2" aria-hidden>
                {['K', '7', 'Q', '2'].map((c, i) => (
                  <span
                    key={c}
                    className="flex h-12 w-11 items-center justify-center rounded-xl bg-white font-mono text-xl font-bold text-brand-600 shadow-soft transition-transform duration-500 ease-spring hover:-translate-y-1"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold leading-tight">One code, {CODE_VALIDITY}.</h3>
                <p className="mt-2 text-sm text-electric-700/80">Re-download your document as often as you need while your code is valid.</p>
              </div>
            </div>
          </Reveal>

          {/* E — WhatsApp */}
          <Reveal className="lg:col-span-2" delay={140}>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-[2rem] bg-[#0b3d2c] p-7 text-white transition-transform duration-500 ease-spring hover:-translate-y-1"
            >
              <div className="space-y-2" aria-hidden>
                <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2 text-xs text-white/80">
                  Hi! Which affidavit do I need for a name change after marriage?
                </div>
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#25D366] px-3.5 py-2 text-xs font-medium text-white">
                  Change of Name — we'll guide you through it 💚
                </div>
              </div>
              <div className="mt-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-bold leading-tight">Humans on WhatsApp</h3>
                  <p className="mt-2 text-sm text-white/60">Stuck on a form? Message us and we'll help.</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] transition-transform duration-300 group-hover:rotate-12">
                  <MessageCircle className="h-5 w-5" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* F — privacy */}
          <Reveal className="lg:col-span-2" delay={200}>
            <Link
              to="/privacy"
              className="group flex h-full flex-col justify-between rounded-[2rem] border border-border bg-white p-7 shadow-soft transition-all duration-500 ease-spring hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-500">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-2xl font-bold leading-tight">
                  Your data, protected
                  <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500" />
                </h3>
                <p className="mt-2 text-sm text-muted">Handled in line with the Nigeria Data Protection Act 2023. Read our privacy statement.</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
