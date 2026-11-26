import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { Check, Download, Loader2, Lock } from 'lucide-react'
import { cn } from '../../lib/utils'
import { useScrollProgress } from '../../lib/useScrollProgress'
import {
  AFFIDAVIT_STATE_PRICES, AFFIDAVIT_TURNAROUND, CODE_VALIDITY, COVERED_STATES, formatNaira,
} from '../../data/services'

/** Sample data for the illustration only. */
const SAMPLE = {
  service: 'Change of Name',
  oldName: 'Chiamaka Eze',
  newName: 'Chiamaka Obi',
  code: 'P4DM',
  state: COVERED_STATES[0],
}
const price = formatNaira(AFFIDAVIT_STATE_PRICES[SAMPLE.state] ?? 0)

/** The demo loops through these phases; `ms` is how long each one holds. */
const PHASES = [
  { label: 'Choosing a service', ms: 1800 },
  { label: 'Filling in details', ms: 3400 },
  { label: 'Processing payment', ms: 2000 },
  { label: 'Code issued', ms: 2000 },
  { label: 'Ready to download', ms: 3800 },
] as const
const SERVICE = 0
const DETAILS = 1
const PAY = 2
const CODE = 3
const READY = 4

/** Steps through PHASES while the demo is on screen; still final frame for reduced motion. */
function useDemoPhase(ref: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState(0)
  const [inView, setInView] = useState(false)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  useEffect(() => {
    if (reduced || !inView) return
    const timer = setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase].ms)
    return () => clearTimeout(timer)
  }, [phase, inView, reduced])

  return reduced ? READY : phase
}

/** Types `text` out while `active`; shows it in full once `done`. */
function useTyped(text: string, active: boolean, done: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setCount(i)
      if (i >= text.length) clearInterval(timer)
    }, 75)
    return () => {
      clearInterval(timer)
      setCount(0)
    }
  }, [active, text])

  if (done) return text
  return active ? text.slice(0, count) : ''
}

type StepState = 'todo' | 'active' | 'done'

function StepDot({ state }: { state: StepState }) {
  return (
    <span
      className={cn(
        'relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-500',
        state === 'done' && 'bg-green-600 text-white',
        state === 'active' && 'bg-white ring-2 ring-brand-400',
        state === 'todo' && 'bg-white ring-1 ring-ink/15',
      )}
    >
      {state === 'done' && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      {state === 'active' && <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />}
    </span>
  )
}

function DocumentPane({ phase, typedName }: { phase: number; typedName: string }) {
  const lines = [94, 82, 88, 64]
  return (
    <div className="relative flex items-center justify-center overflow-hidden rounded-[1.35rem] bg-brand-50 px-5 py-10 sm:px-8 sm:py-12">
      <div aria-hidden className="absolute inset-0 bg-dots-light opacity-70 mask-radial" />

      <div
        className={cn(
          'relative w-full max-w-[360px] rounded-xl bg-white p-6 shadow-[0_30px_60px_-28px_rgb(55_31_78/0.45),0_0_0_1px_rgb(55_31_78/0.06)] transition-transform duration-700 ease-spring sm:p-7',
          phase >= READY ? 'rotate-0 scale-[1.015]' : '-rotate-[1.25deg]',
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ink/40">Sworn affidavit</span>
          <img src="/logo-icon.png" alt="" className="h-5 w-auto opacity-90" />
        </div>

        <p className="mt-4 font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-xl">
          Affidavit of {SAMPLE.service}
        </p>

        <p className="mt-4 min-h-[3.4rem] text-[11.5px] leading-relaxed text-ink/65">
          I,{' '}
          <span className="font-semibold text-ink">
            {typedName || <span className="inline-block h-2 w-20 rounded-full bg-ink/10 align-middle" />}
            {phase === DETAILS && <span className="ml-px inline-block h-3 w-px animate-caret bg-brand-500 align-middle" />}
          </span>
          , formerly known as <span className="font-semibold text-ink">{SAMPLE.oldName}</span>, make oath and state as
          follows:
        </p>

        <ol className="mt-3 space-y-2.5">
          {lines.map((width, i) => (
            <li key={i} className="flex items-center gap-2.5">
              <span className="w-3 font-mono text-[9px] text-ink/30">{i + 1}.</span>
              <span className="h-1.5 flex-1">
                <span
                  className="block h-full rounded-full bg-ink/10 transition-[width] duration-700 ease-spring"
                  style={{
                    width: phase >= DETAILS ? `${width}%` : '0%',
                    transitionDelay: phase === DETAILS ? `${900 + i * 280}ms` : '0ms',
                  }}
                />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex items-end justify-between gap-4">
          <div>
            <svg viewBox="0 0 120 36" className="h-8 w-24 text-brand-600" aria-hidden>
              <path
                d="M4 26c8-10 14-18 18-14s-6 16 2 14 10-16 16-12-2 12 4 11 8-9 14-8 4 7 10 6 10-6 16-6 10 3 14 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: phase >= READY ? 0 : 1,
                  transition: phase >= READY ? 'stroke-dashoffset 1.1s cubic-bezier(0.6,0,0.2,1) 0.2s' : 'none',
                }}
              />
            </svg>
            <span className="mt-1 block border-t border-ink/15 pt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ink/40">
              Deponent
            </span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/40">{SAMPLE.state} State</span>
        </div>

        {/* Ready badge */}
        <span
          className={cn(
            'absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full bg-green-600 py-1.5 pl-2 pr-3 text-xs font-semibold text-white shadow-glow-green transition-all duration-500 ease-spring',
            phase >= READY ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
          )}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
          Ready
        </span>
      </div>
    </div>
  )
}

function CheckoutPane({ phase, typedName }: { phase: number; typedName: string }) {
  const stateOf = (step: number): StepState => (phase > step ? 'done' : phase === step ? 'active' : 'todo')

  const rows: { label: string; value: string; state: StepState; mono?: boolean }[] = [
    { label: 'Service', value: SAMPLE.service, state: stateOf(SERVICE) },
    { label: 'State', value: `${SAMPLE.state} State`, state: stateOf(SERVICE) },
    { label: 'Details', value: typedName || '—', state: stateOf(DETAILS) },
    { label: 'Payment', value: phase > PAY ? `${price} paid` : price, state: stateOf(PAY) },
    { label: 'Code', value: phase > PAY ? SAMPLE.code : '—', state: stateOf(CODE), mono: phase > PAY },
  ]

  return (
    <div className="flex flex-col rounded-[1.35rem] bg-white p-5 ring-1 ring-ink/[0.05] sm:p-6">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">New request</p>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-500">
          Affidavit
        </span>
      </div>

      <ol className="relative mt-5 space-y-3.5">
        <span aria-hidden className="absolute bottom-3 left-3 top-3 w-px bg-ink/10" />
        {rows.map((row) => (
          <li key={row.label} className="relative flex items-center gap-3 text-sm">
            <StepDot state={row.state} />
            <span className={cn('transition-colors duration-500', row.state === 'todo' ? 'text-ink/35' : 'text-ink/55')}>
              {row.label}
            </span>
            <span
              className={cn(
                'ml-auto truncate text-right font-medium tabular-nums transition-colors duration-500',
                row.state === 'todo' ? 'text-ink/25' : 'text-ink',
                row.mono && 'font-mono tracking-[0.2em]',
              )}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ol>

      <div className="my-5 border-t border-dashed border-ink/10" />

      {/* Bottom action — cross-fades between the stages */}
      <div className="relative mt-auto h-[5.5rem]">
        <div
          className={cn(
            'absolute inset-0 flex flex-col justify-end transition-all duration-500',
            phase <= PAY ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
          )}
        >
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-sm text-ink/50">Total</span>
            <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{price}</span>
          </div>
          <div
            className={cn(
              'flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brand-400 to-brand-600 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_12px_28px_-14px_rgb(55_31_78/0.8)] transition-all duration-300',
              phase === PAY && 'scale-[0.98] opacity-90',
            )}
          >
            {phase === PAY ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            {phase === PAY ? 'Confirming payment…' : `Pay ${price}`}
          </div>
        </div>

        <div
          className={cn(
            'absolute inset-0 flex flex-col justify-end transition-all duration-500',
            phase === CODE ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
          )}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Your redemption code</p>
          <div className="mt-2 flex gap-2">
            {SAMPLE.code.split('').map((char, i) => (
              <span
                key={char}
                className={cn(
                  'flex h-12 flex-1 items-center justify-center rounded-xl bg-ink font-mono text-xl font-semibold text-white transition-all duration-500 ease-spring',
                  phase === CODE ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                )}
                style={{ transitionDelay: phase === CODE ? `${i * 110}ms` : '0ms' }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <div
          className={cn(
            'absolute inset-0 flex flex-col justify-end transition-all duration-500',
            phase === READY ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
          )}
        >
          <p className="mb-3 text-sm text-ink/55">
            Code <span className="font-mono font-semibold tracking-[0.15em] text-ink">{SAMPLE.code}</span> · reusable
            for {CODE_VALIDITY}
          </p>
          <div className="flex h-12 items-center justify-center gap-2 rounded-full bg-green-600 text-sm font-semibold text-white shadow-glow-green">
            <Download className="h-4 w-4" />
            Download document
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Product-led visual: a live, looping demo of the request flow — the affidavit
 * fills in, payment confirms, the code arrives, the document is ready. Tilts up
 * into place on scroll.
 */
export function ProductPreview() {
  const tiltRef = useRef<HTMLDivElement>(null)
  useScrollProgress(tiltRef, { start: 1, end: 0.35, endEdge: 'top' })
  const phase = useDemoPhase(tiltRef)
  const typedName = useTyped(SAMPLE.newName, phase === DETAILS, phase > DETAILS)

  const tilt: CSSProperties = {
    transform: 'perspective(1800px) rotateX(calc((1 - var(--p, 1)) * 14deg)) scale(calc(0.94 + var(--p, 1) * 0.06))',
    transformOrigin: '50% 0%',
  }

  return (
    <section aria-label="See how it works" className="relative px-4 pb-6 sm:px-6 lg:px-8">
      <p className="sr-only">
        Animated illustration: an affidavit of change of name is filled in, payment is confirmed, a redemption code
        is issued, and the document becomes ready to download in about {AFFIDAVIT_TURNAROUND}.
      </p>

      <div ref={tiltRef} className="relative mx-auto max-w-5xl">
        <div aria-hidden className="absolute inset-x-[10%] -bottom-4 top-1/3 -z-10 rounded-full bg-brand-300/30 blur-[90px]" />

        <div aria-hidden style={tilt} className="will-change-transform">
          <div className="rounded-[1.75rem] border border-white bg-white/70 p-2 shadow-[0_50px_100px_-45px_rgb(55_31_78/0.5),0_0_0_1px_rgb(55_31_78/0.05)] backdrop-blur-xl sm:rounded-[2rem]">
            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
              </div>
              <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 py-1 font-mono text-[11px] text-ink/50 ring-1 ring-ink/[0.05]">
                <Lock className="h-3 w-3 shrink-0 text-green-600" />
                <span className="truncate">paddimi.com/affidavit</span>
              </div>
              <span className="hidden min-w-[9.5rem] items-center justify-end gap-1.5 font-mono text-[11px] text-ink/45 sm:flex">
                <span className={cn('h-1.5 w-1.5 rounded-full', phase === READY ? 'bg-green-500' : 'animate-pulse bg-brand-400')} />
                {PHASES[phase].label}
              </span>
              <span className="w-10 sm:hidden" />
            </div>

            <div className="grid gap-2 md:grid-cols-[1.2fr_1fr]">
              <DocumentPane phase={phase} typedName={typedName} />
              <CheckoutPane phase={phase} typedName={typedName} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
