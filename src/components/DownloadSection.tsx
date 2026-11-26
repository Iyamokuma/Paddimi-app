import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Download, CheckCircle2, AlertCircle, Loader2, KeyRound, Zap, Repeat, MonitorSmartphone,
} from 'lucide-react'
import { Button } from './ui/Button'
import { CodeInput } from './ui/CodeInput'
import { Eyebrow } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { trackRequestByCode, getDocumentDownloadUrl } from '../lib/api/requests'
import { getWhatsAppLink } from '../config/contact'
import { CODE_VALIDITY } from '../data/services'
import type { TrackedRequest } from '../types'

const perks = [
  { icon: MonitorSmartphone, label: 'Electronic delivery' },
  { icon: Zap, label: 'No office visit' },
  { icon: Repeat, label: `Reusable for ${CODE_VALIDITY}` },
]

export function DownloadSection() {
  const [searchParams] = useSearchParams()
  const [code, setCode] = useState('')
  const [searched, setSearched] = useState(false)
  const [request, setRequest] = useState<TrackedRequest | null>(null)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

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

  const canDownload = request?.downloadAvailable ?? false
  const notFound = searched && !loading && !request

  const handleDownload = async () => {
    if (!canDownload) return
    setDownloading(true)
    try {
      const url = await getDocumentDownloadUrl(code)
      if (url && url !== '#demo-download') {
        window.open(url, '_blank')
      }
      setDownloaded(true)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dots-light opacity-60 mask-radial" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink p-7 text-white shadow-lift sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-electric-400/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-96 w-96 rounded-full bg-electric-600/30 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-70 mask-radial" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />

            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
              <div>
                <Eyebrow tone="dark">Redeem your code</Eyebrow>
                <h2 className="mt-4 text-4xl font-semibold leading-[1.04] text-balance sm:text-5xl">
                  Got a code?{' '}
                  <span className="accent text-gradient-sky">Unlock your document.</span>
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-white/60">
                  Enter the 4-character redemption code from your email or SMS to download your
                  completed affidavit or publication — as many times as you need.
                </p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {perks.map((perk) => (
                    <li
                      key={perk.label}
                      className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white/75 ring-1 ring-white/10"
                    >
                      <perk.icon className="h-3.5 w-3.5 text-electric-300" />
                      {perk.label}
                    </li>
                  ))}
                </ul>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (code.length === 4) setSearched(true)
                }}
                className="w-full rounded-3xl border-gradient glass-dark p-6 sm:p-8 lg:w-[400px]"
              >
                <label htmlFor="download-code" className="block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Redemption code
                </label>
                <div className="mt-4 flex justify-center">
                  <CodeInput
                    id="download-code"
                    tone="dark"
                    value={code}
                    onChange={(next) => {
                      setCode(next)
                      setSearched(false)
                      setDownloaded(false)
                    }}
                    onComplete={() => setSearched(true)}
                    state={notFound ? 'error' : canDownload ? 'success' : 'idle'}
                  />
                </div>

                <Button
                  type="submit"
                  variant="light"
                  size="lg"
                  className="mt-6 w-full"
                  disabled={code.length < 4 || loading}
                >
                  {loading ? (
                    <><Loader2 className="h-5 w-5 animate-spin" /> Checking code…</>
                  ) : (
                    <><KeyRound className="h-5 w-5" /> Unlock document</>
                  )}
                </Button>

                <div aria-live="polite">
                  {notFound && (
                    <div className="mt-5 flex items-start gap-3 rounded-2xl bg-rose-500/10 p-4 text-left ring-1 ring-rose-400/30">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                      <div>
                        <p className="text-sm font-semibold text-rose-100">Code not found</p>
                        <p className="mt-0.5 text-xs text-rose-100/70">Check the 4 characters in your email or SMS and try again.</p>
                      </div>
                    </div>
                  )}

                  {request && !request.downloadAvailable && (
                    <div className="mt-5 flex items-start gap-3 rounded-2xl bg-electric-400/10 p-4 text-left ring-1 ring-electric-300/30">
                      <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-electric-300" />
                      <div>
                        <p className="text-sm font-semibold text-electric-100">Still processing</p>
                        <p className="mt-0.5 text-xs font-medium text-electric-100/90">{request.serviceName}</p>
                        <p className="mt-1 text-xs leading-relaxed text-electric-100/70">
                          Your {request.category === 'newspaper' ? 'publication' : 'affidavit'} is not ready yet.
                          We'll email you when it's done — then come back and enter{' '}
                          <span className="font-mono font-semibold text-electric-100">{request.code}</span> to download.
                        </p>
                      </div>
                    </div>
                  )}

                  {canDownload && !downloaded && request && (
                    <div className="mt-5 rounded-2xl bg-green-400/10 p-5 text-center ring-1 ring-green-300/30">
                      <CheckCircle2 className="mx-auto h-8 w-8 text-green-300" />
                      <p className="mt-2 font-semibold text-green-100">{request.serviceName} is ready</p>
                      <p className="mt-1 text-xs text-green-100/70">
                        Code valid until{' '}
                        {new Date(request.expiresAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}.
                        Download as often as you need.
                      </p>
                      <Button
                        variant="success"
                        size="lg"
                        className="mt-4 w-full"
                        onClick={handleDownload}
                        disabled={downloading}
                      >
                        {downloading ? (
                          <><Loader2 className="h-5 w-5 animate-spin" /> Preparing download…</>
                        ) : (
                          <><Download className="h-5 w-5" /> Download document</>
                        )}
                      </Button>
                    </div>
                  )}

                  {downloaded && (
                    <div className="mt-5 rounded-2xl bg-green-400/10 p-5 text-center ring-1 ring-green-300/30">
                      <CheckCircle2 className="mx-auto h-8 w-8 text-green-300" />
                      <p className="mt-2 font-semibold text-green-100">Download started</p>
                      <p className="mt-1 text-xs text-green-100/70">
                        You can use the same code again anytime within {CODE_VALIDITY}.
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-5 text-center text-xs text-white/45">
                  Lost your code?{' '}
                  <Link to="/track" className="font-semibold text-white/75 underline-offset-4 hover:text-electric-200 hover:underline">
                    Track a request
                  </Link>{' '}
                  or{' '}
                  <a
                    href={getWhatsAppLink('Hello Paddimi, I need help finding my redemption code.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white/75 underline-offset-4 hover:text-electric-200 hover:underline"
                  >
                    ask on WhatsApp
                  </a>
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
