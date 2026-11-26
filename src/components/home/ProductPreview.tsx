import { useRef, type CSSProperties } from 'react'
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
import { useScrollProgress } from '../../lib/useScrollProgress'
import { AFFIDAVIT_STATE_PRICES, AFFIDAVIT_TURNAROUND, COVERED_STATES, formatNaira } from '../../data/services'

/** A sample redemption code purely for the illustration. */
const SAMPLE_CODE = 'P4DM'
const sampleState = COVERED_STATES[0]
const samplePrice = formatNaira(AFFIDAVIT_STATE_PRICES[sampleState] ?? 0)

const steps = ['State', 'Service', 'Details', 'Documents', 'Payment']

/**
 * A product shot of the request flow that tilts up into place as you scroll
 * (driven by the --p custom property, 0 → 1).
 */
export function ProductPreview() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, { start: 1, end: 0.3, endEdge: 'top' })

  const tilt: CSSProperties = {
    transform:
      'perspective(1800px) rotateX(calc((1 - var(--p, 1)) * 22deg)) scale(calc(0.9 + var(--p, 1) * 0.1)) translateY(calc((1 - var(--p, 1)) * -24px))',
    transformOrigin: '50% 0%',
  }

  return (
    <section aria-label="What requesting looks like" className="relative px-4 pb-10 sm:px-6 lg:px-8">
      <p className="sr-only">
        Illustration of the Paddimi request flow: choose a state and service, fill in your details, pay, and
        receive a redemption code to download your document.
      </p>

      <div ref={ref} className="relative mx-auto max-w-6xl">
        {/* Glow under the window */}
        <div aria-hidden className="absolute inset-x-[8%] -bottom-6 top-1/3 -z-10 rounded-full bg-electric-400/35 blur-[90px]" />

        <div aria-hidden style={tilt} className="relative will-change-transform">
          <div className="rounded-[1.75rem] border border-white bg-white/70 p-2 shadow-[0_50px_100px_-40px_rgb(3_6_26/0.55),0_0_0_1px_rgb(3_6_26/0.04)] backdrop-blur-xl sm:rounded-[2rem]">
            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 py-1 font-mono text-[11px] text-ink/50 ring-1 ring-ink/[0.05]">
                <Lock className="h-3 w-3 shrink-0 text-green-400" />
                <span className="truncate">paddimi.com/affidavit</span>
              </div>
              <span className="hidden font-mono text-[11px] text-ink/40 sm:block">Step 5 of 5</span>
              <span className="w-10 sm:hidden" />
            </div>

            <div className="grid gap-2 md:grid-cols-[1.4fr_1fr]">
              {/* Video pane */}
              <div className="relative overflow-hidden rounded-[1.35rem] bg-ink">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/hero-image.jpg"
                  className="aspect-[16/11] h-full w-full object-cover"
                >
                  <source src="/hero-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-electric-200/20 to-transparent" />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-300" />
                  </span>
                  Preparing your affidavit
                </div>

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-white/10 p-4 text-white backdrop-blur-xl">
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">Affidavit of</p>
                      <p className="truncate font-display text-lg font-semibold tracking-tight sm:text-xl">Change of Name</p>
                    </div>
                    <p className="hidden shrink-0 font-mono text-xs text-white/70 sm:block">ready in {AFFIDAVIT_TURNAROUND}</p>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {steps.map((step, i) => (
                      <span key={step} className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                        <span className={i < 4 ? 'block h-full w-full rounded-full bg-white' : 'block h-full w-2/3 rounded-full bg-electric-300'} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order pane */}
              <div className="flex flex-col rounded-[1.35rem] bg-white p-5 ring-1 ring-ink/[0.05] sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="font-display text-lg font-semibold tracking-tight text-ink">Order summary</p>
                  <span className="rounded-full bg-electric-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-electric-600">
                    Affidavit
                  </span>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ['State', `${sampleState} State`],
                    ['Service', 'Change of Name'],
                    ['Turnaround', AFFIDAVIT_TURNAROUND],
                    ['Delivery', 'Electronic download'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4">
                      <dt className="text-ink/50">{label}</dt>
                      <dd className="flex items-center gap-1.5 font-medium text-ink">
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="my-5 border-t border-dashed border-ink/10" />

                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-ink/50">Total</span>
                  <span className="font-display text-3xl font-semibold tracking-tight text-ink">{samplePrice}</span>
                </div>

                <div className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-electric-400 to-electric-600 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_28px_-12px_rgb(53_99_245/0.8)]">
                  <Lock className="h-4 w-4" />
                  Pay {samplePrice}
                </div>

                <div className="mt-auto pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Your redemption code</p>
                  <div className="mt-2 flex gap-2">
                    {SAMPLE_CODE.split('').map((char) => (
                      <span
                        key={char}
                        className="flex h-11 w-10 items-center justify-center rounded-xl bg-ink font-mono text-lg font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating notification */}
          <div className="absolute -left-3 top-[58%] hidden animate-float-slow items-center gap-3 rounded-2xl border border-white bg-white/85 p-3 pr-5 shadow-[0_24px_48px_-20px_rgb(3_6_26/0.45)] backdrop-blur-xl sm:flex lg:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-400 text-white shadow-glow-green">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold text-ink">Payment confirmed</span>
              <span className="block text-xs text-ink/50">Code sent to your inbox</span>
            </span>
          </div>

          <div className="absolute -bottom-5 right-10 hidden animate-float items-center gap-2 rounded-full border border-white bg-white/85 px-4 py-2 text-sm font-medium text-ink shadow-[0_24px_48px_-20px_rgb(3_6_26/0.45)] backdrop-blur-xl lg:-right-8 lg:flex">
            <ShieldCheck className="h-4 w-4 text-electric-500" />
            Secure checkout
          </div>
        </div>
      </div>
    </section>
  )
}
