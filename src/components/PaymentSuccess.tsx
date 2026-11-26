import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, Mail, MessageSquare, ArrowRight, Download, Clock, Home } from 'lucide-react'
import { Button } from './ui/Button'
import { buttonClasses } from './ui/buttonStyles'
import { Eyebrow } from './ui/SectionHeading'
import { formatNaira, CODE_VALIDITY } from '../data/services'
import type { NotifyChannel } from '../lib/customer'
import type { ServiceCategory } from '../types'

interface PaymentSuccessProps {
  code: string
  serviceName: string
  contactPhone: string
  contactEmail: string
  notifyChannels: NotifyChannel[]
  total: number
  category: ServiceCategory
  turnaround?: string
}

const AUTO_REDIRECT_SECONDS = 10

const CONFETTI_COLORS = ['#8fb0ff', '#5e88ff', '#c9d8ff', '#ffffff', '#dcbd70', '#3563f5']

/** Deterministic confetti layout (pure CSS animation, no library). */
const confetti = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${((i * 0.29) % 2.4).toFixed(2)}s`,
  duration: `${(3.2 + ((i * 0.53) % 1.8)).toFixed(2)}s`,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 6 + (i % 4) * 2,
  round: i % 3 === 0,
}))

function CountdownRing({ secondsLeft }: { secondsLeft: number }) {
  const r = 16
  const c = 2 * Math.PI * r
  const progress = secondsLeft / AUTO_REDIRECT_SECONDS
  return (
    <span className="relative inline-flex h-10 w-10 items-center justify-center">
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" stroke="var(--color-border)" strokeWidth="3" />
        <circle
          cx="20" cy="20" r={r} fill="none" stroke="var(--color-electric-400)" strokeWidth="3" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <span className="font-mono text-xs font-bold text-foreground">{secondsLeft}</span>
    </span>
  )
}

export function PaymentSuccess({
  serviceName, contactPhone, contactEmail, notifyChannels, total, category, turnaround,
}: PaymentSuccessProps) {
  const docKind = category === 'newspaper' ? 'publication' : 'affidavit'
  const navigate = useNavigate()
  const [secondsLeft, setSecondsLeft] = useState(AUTO_REDIRECT_SECONDS)

  useEffect(() => {
    if (secondsLeft <= 0) {
      navigate('/', { replace: true })
      return
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft, navigate])

  const nextSteps = [
    'Check your email for your redemption code',
    `We prepare your ${docKind}${turnaround ? ` — expected within ${turnaround}` : ''}`,
    'You’ll receive another email when it is ready to download',
    'Enter the code from your email in the homepage Download section',
  ]

  return (
    <>
      <section className="relative isolate overflow-hidden bg-aurora pb-28 pt-32 text-center text-white sm:pb-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden">
          {confetti.map((piece, i) => (
            <span
              key={i}
              className="absolute top-0 animate-confetti"
              style={{
                left: piece.left,
                width: piece.size,
                height: piece.round ? piece.size : piece.size * 1.6,
                background: piece.color,
                borderRadius: piece.round ? '9999px' : '2px',
                animationDelay: piece.delay,
                animationDuration: piece.duration,
              } as CSSProperties}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <div className="relative mx-auto h-24 w-24">
            <span className="absolute inset-0 animate-ping rounded-full bg-green-300/30" />
            <span className="absolute -inset-3 rounded-full border border-green-300/20" />
            <span className="relative flex h-24 w-24 animate-pop items-center justify-center rounded-full bg-gradient-to-br from-green-300 to-green-500 shadow-[0_20px_50px_-15px_rgb(61_148_112/0.9)]">
              <CheckCircle2 className="h-11 w-11 text-white" />
            </span>
          </div>

          <Eyebrow tone="dark" className="mt-8 justify-center">Payment confirmed</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.02] text-balance sm:text-6xl">
            You&apos;re all set — <span className="accent text-gradient-sky">it&apos;s on the way.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-white/65 sm:text-lg">
            Your {docKind} request for <strong className="text-white">{serviceName}</strong> is confirmed.
          </p>
        </div>
      </section>

      <div className="relative mx-auto -mt-16 max-w-3xl px-4 pb-24 sm:-mt-20 sm:px-6 lg:px-8">
        {/* Receipt */}
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-border">
          <div className="flex items-end justify-between gap-4 px-6 pb-6 pt-7 sm:px-8">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-electric-600">Receipt</p>
              <p className="mt-1 font-display text-lg font-semibold leading-snug">{serviceName}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted">Amount paid</p>
              <p className="font-display text-3xl font-bold tracking-tight text-brand-600">{formatNaira(total)}</p>
            </div>
          </div>

          <div aria-hidden className="relative h-6">
            <span className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-surface" />
            <span className="absolute -right-3 top-0 h-6 w-6 rounded-full bg-surface" />
            <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-border" />
          </div>

          <div className="grid gap-4 px-6 pb-7 pt-1 sm:grid-cols-2 sm:px-8">
            <div className="flex items-start gap-3 rounded-2xl bg-brand-50/70 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-500 shadow-soft">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">Your code has been emailed</p>
                <p className="mt-1 break-words text-xs leading-relaxed text-muted">
                  Sent to <strong className="text-foreground">{contactEmail}</strong>. Check your inbox (and spam).
                  Valid for {CODE_VALIDITY}.
                </p>
                {notifyChannels.includes('sms') && contactPhone && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                    <MessageSquare className="h-3.5 w-3.5 text-brand-400" />
                    Also by SMS to <strong className="text-foreground">{contactPhone}</strong>
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-electric-50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-electric-600 shadow-soft">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Your request will be ready soon</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  We are preparing your {docKind}
                  {turnaround ? <> — expected within <strong className="text-green-600">{turnaround}</strong></> : ''}.
                  You&apos;ll get another email when it&apos;s ready.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What happens next */}
        <div className="mt-6 rounded-[2rem] border border-border bg-white p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold">What happens next?</h2>
          <ol className="mt-5 space-y-4">
            {nextSteps.map((text, i) => (
              <li key={text} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-bold text-electric-300">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/track" className={buttonClasses({ variant: 'light', size: 'lg', className: 'w-full sm:w-auto' })}>
            Track my request
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/#download" className={buttonClasses({ variant: 'primary', size: 'lg', className: 'w-full sm:w-auto' })}>
            <Download className="h-4 w-4" />
            Go to download
          </Link>
          <Button
            variant="ghost"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => navigate('/', { replace: true })}
          >
            <Home className="h-4 w-4" />
            Back to home now
          </Button>
        </div>

        <p className="mt-6 flex items-center justify-center gap-3 text-xs text-muted">
          <CountdownRing secondsLeft={secondsLeft} />
          Returning to the homepage automatically in {secondsLeft}s…
        </p>
      </div>
    </>
  )
}
