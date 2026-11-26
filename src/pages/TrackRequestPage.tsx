import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search, CheckCircle2, Clock, Copy, Check, Download, Loader2, SearchX, Mail, MessageCircle, Radar,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { buttonClasses } from '../components/ui/buttonStyles'
import { CodeInput } from '../components/ui/CodeInput'
import { Badge } from '../components/ui/Badge'
import { PageHeader } from '../components/layout/PageHeader'
import { CODE_VALIDITY } from '../data/services'
import { getWhatsAppLink } from '../config/contact'
import { trackRequestByCode } from '../lib/api/requests'
import { cn } from '../lib/utils'
import type { RequestStatus, TrackedRequest } from '../types'

const statusConfig: Record<RequestStatus, { label: string; variant: 'default' | 'success' | 'warning' | 'info' }> = {
  pending_payment: { label: 'Awaiting Payment', variant: 'default' },
  submitted: { label: 'Submitted', variant: 'info' },
  processing: { label: 'Processing', variant: 'warning' },
  approved: { label: 'Approved — Ready for Download', variant: 'success' },
  published: { label: 'Published', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'default' },
}

/** Notches + dashed line that make a card look like a torn-off ticket. */
function Perforation() {
  return (
    <div aria-hidden className="relative h-6">
      <span className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-surface" />
      <span className="absolute -right-3 top-0 h-6 w-6 rounded-full bg-surface" />
      <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-border" />
    </div>
  )
}

export function TrackRequestPage() {
  const [searchParams] = useSearchParams()
  const [code, setCode] = useState('')
  const [searched, setSearched] = useState(false)
  const [copied, setCopied] = useState(false)

  const [request, setRequest] = useState<TrackedRequest | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const paramCode = searchParams.get('code')
    if (paramCode) {
      setCode(paramCode.toUpperCase().slice(0, 4))
      setSearched(true)
    }
  }, [searchParams])

  useEffect(() => {
    if (!searched || code.length < 4) {
      setRequest(null)
      return
    }
    setLoading(true)
    trackRequestByCode(code)
      .then(setRequest)
      .finally(() => setLoading(false))
  }, [searched, code])

  const found = searched && !!request && !loading
  const notFound = searched && !loading && !request

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(code.toUpperCase())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const status = request ? (statusConfig[request.status] ?? statusConfig.submitted) : null
  const currentIndex = request ? request.timeline.findIndex((t) => !t.completed) : -1

  return (
    <>
      <PageHeader
        eyebrow="Track request"
        icon={<Search />}
        title="Where's my"
        accent="document?"
        description="Enter your 4-character redemption code to check processing status."
      />

      <div className="relative mx-auto -mt-16 max-w-3xl px-4 pb-24 sm:-mt-20 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-[2rem] border border-border bg-white p-6 text-center shadow-lift sm:p-10"
        >
          <label htmlFor="track-code" className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-600">
            Redemption code
          </label>
          <div className="mt-5 flex justify-center">
            <CodeInput
              id="track-code"
              value={code}
              onChange={(next) => {
                setCode(next)
                setSearched(false)
              }}
              onComplete={() => setSearched(true)}
              state={notFound ? 'error' : found ? 'success' : 'idle'}
            />
          </div>
          <Button type="submit" variant="dark" size="lg" className="mt-7 w-full sm:w-auto sm:min-w-56" disabled={code.length < 4 || loading}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Looking it up…</> : <><Radar className="h-4 w-4 text-electric-300" /> Track request</>}
          </Button>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
            <Mail className="h-3.5 w-3.5" />
            Your code is in your payment confirmation email (and SMS, if you added a phone number).
          </p>
        </form>

        <div aria-live="polite">
          {loading && (
            <div className="mt-8 space-y-4" aria-label="Loading">
              {[0, 1].map((i) => (
                <div key={i} className="h-40 animate-pulse rounded-[2rem] bg-gradient-to-r from-brand-50 via-white to-brand-50" />
              ))}
            </div>
          )}

          {notFound && (
            <div className="mt-8 animate-fade-up rounded-[2rem] border border-rose-200 bg-rose-50/70 p-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-soft">
                <SearchX className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-xl font-semibold text-rose-900">No request found</p>
              <p className="mt-1 text-sm text-rose-700">Codes are 4 letters or numbers — double-check yours and try again.</p>
              <a
                href={getWhatsAppLink(`Hello Paddimi, I can't find my request with code ${code}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'whatsapp', size: 'md', className: 'mt-5' })}
              >
                <MessageCircle className="h-4 w-4" />
                Ask us on WhatsApp
              </a>
            </div>
          )}

          {found && request && status && (
            <div className="mt-8 animate-fade-up space-y-6">
              {/* Ticket */}
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-border">
                <div className="relative isolate overflow-hidden bg-ink px-6 py-7 text-white sm:px-8">
                  <div className="pointer-events-none absolute -right-10 -top-16 -z-10 h-48 w-48 rounded-full bg-electric-400/25 blur-3xl" />
                  <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">Redemption code</p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="font-mono text-4xl font-bold tracking-[0.25em] text-electric-200">{request.code}</span>
                        <button
                          type="button"
                          onClick={copyCode}
                          aria-label={copied ? 'Copied' : 'Copy code'}
                          className="rounded-full bg-white/10 p-2 text-white/70 transition hover:bg-white/20 hover:text-white"
                        >
                          {copied ? <Check className="h-4 w-4 text-green-300" /> : <Copy className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Badge variant={status.variant} dot className="self-start sm:self-center">{status.label}</Badge>
                  </div>
                </div>

                <Perforation />

                <dl className="grid gap-5 px-6 pb-7 sm:grid-cols-3 sm:px-8">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Service</dt>
                    <dd className="mt-1 text-sm font-semibold">{request.serviceName}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Submitted</dt>
                    <dd className="mt-1 text-sm font-semibold">
                      {new Date(request.submittedAt).toLocaleDateString('en-NG', {
                        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Code valid until</dt>
                    <dd className="mt-1 text-sm font-semibold">
                      {new Date(request.expiresAt).toLocaleDateString('en-NG', {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Timeline */}
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft sm:p-8">
                <h2 className="text-xl font-semibold">Progress</h2>
                <ol className="mt-6">
                  {request.timeline.map((item, index) => {
                    const isCurrent = index === currentIndex
                    const isLast = index === request.timeline.length - 1
                    return (
                      <li key={item.status + item.label} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span
                            className={cn(
                              'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all',
                              item.completed && 'bg-green-400 text-white shadow-[0_6px_16px_-6px_rgb(61_148_112/0.8)]',
                              isCurrent && 'bg-ink text-electric-300 ring-4 ring-electric-300/25',
                              !item.completed && !isCurrent && 'border-2 border-border bg-white text-muted',
                            )}
                          >
                            {isCurrent && <span className="absolute inset-0 animate-ping rounded-full bg-electric-300/30" />}
                            {item.completed ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                          </span>
                          {!isLast && (
                            <span
                              className={cn(
                                'my-1 w-0.5 flex-1 min-h-8 rounded-full',
                                item.completed ? 'bg-gradient-to-b from-green-300 to-green-200' : 'bg-border',
                              )}
                            />
                          )}
                        </div>
                        <div className={cn('pt-1.5', !isLast && 'pb-7')}>
                          <p className={cn('text-sm font-semibold', item.completed || isCurrent ? 'text-foreground' : 'text-muted')}>
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">{item.date}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>

              {request.downloadAvailable ? (
                <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-500 to-green-700 p-8 text-center text-white shadow-lift">
                  <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full bg-green-300/30 blur-3xl" />
                  <CheckCircle2 className="mx-auto h-10 w-10 text-green-200" />
                  <p className="mt-3 font-display text-2xl font-bold">Your document is ready!</p>
                  <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
                    Enter code <strong className="font-mono text-white">{request.code}</strong> on the homepage to download.
                    Reusable for {CODE_VALIDITY}.
                  </p>
                  <Link to={`/?code=${request.code}#download`} className={buttonClasses({ variant: 'light', size: 'lg', className: 'mt-6' })}>
                    <Download className="h-4 w-4" />
                    Download now
                  </Link>
                </div>
              ) : (
                <div className="flex items-start gap-4 rounded-[2rem] border border-gold-200 bg-gold-50 p-6 sm:p-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-gold-600 shadow-soft">
                    <Loader2 className="h-6 w-6 animate-spin" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-gold-800">Still processing</p>
                    <p className="mt-1 text-sm leading-relaxed text-gold-700">
                      Your {request.category === 'newspaper' ? 'publication' : 'affidavit'} is not ready yet.
                      We will email you when it is done. Then enter code{' '}
                      <strong className="font-mono">{request.code}</strong> on the homepage to download.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
