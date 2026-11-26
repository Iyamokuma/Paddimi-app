import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Starfield } from '../ui/Starfield'
import { HeroCommand } from './HeroCommand'
import { ServiceTicker } from './ServiceTicker'

/** A collaborator-style cursor with a name tag, drifting over the headline. */
function FloatingCursor({
  label, className, flip, alt,
}: { label: string; className?: string; flip?: boolean; alt?: boolean }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute hidden md:block', className)}>
      <div className={cn('flex items-start gap-1', flip && 'flex-row-reverse', alt ? 'animate-drift-alt' : 'animate-drift')}>
        <MousePointer2
          className={cn(
            'h-6 w-6 fill-electric-400/40 text-white drop-shadow-[0_4px_12px_rgb(94_136_255/0.7)]',
            flip && '-scale-x-100',
          )}
          strokeWidth={1.6}
        />
        <span className="mt-5 whitespace-nowrap rounded-full border border-white/25 bg-electric-500/55 px-2.5 py-1 text-xs font-medium text-white shadow-[0_8px_24px_-8px_rgb(53_99_245/0.8)] backdrop-blur-md">
          {label}
        </span>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative isolate z-20 overflow-x-clip text-white">
      {/* Sky: gradients + stars + grain, clipped to the section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-horizon">
        <Starfield fadeFrom={0.5} />
        {/* Faint horizon arc */}
        <div className="absolute left-1/2 top-[50%] aspect-square w-[260%] -translate-x-1/2 rounded-full border-t border-white/10 shadow-[inset_0_60px_140px_-50px_rgb(188_207_255/0.4),0_-20px_80px_-30px_rgb(120_160_255/0.5)] sm:w-[170%]" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-14 pt-32 text-center sm:px-6 sm:pt-40 lg:pt-44">
        <Link
          to="/affidavit?service=customized-affidavit"
          className="group inline-flex max-w-full animate-blur-in items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] py-1 pl-1 pr-3.5 text-[13px] text-white/85 backdrop-blur-md transition hover:border-white/35 hover:bg-white/10 sm:text-sm"
        >
          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-electric-600">
            New
          </span>
          <span className="truncate">Customized affidavits — any wording you need</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <div className="relative mx-auto mt-8 max-w-5xl sm:mt-10">
          <FloatingCursor label="Change of name" className="-left-2 top-[34%] lg:left-0" flip />
          <FloatingCursor label="Loss of SIM" className="-right-4 bottom-[-6%] lg:right-2" alt />

          <h1
            className="animate-blur-in text-[3.1rem] font-medium leading-[0.98] tracking-[-0.026em] text-balance sm:text-7xl lg:text-[5.75rem]"
            style={{ animationDelay: '90ms' }}
          >
            Sworn affidavits,
            <br />
            <span className="accent text-gradient-sky">without the queue</span>
          </h1>
        </div>

        <p
          className="mx-auto mt-7 max-w-2xl animate-blur-in text-base leading-relaxed text-white/80 text-pretty sm:text-lg"
          style={{ animationDelay: '180ms' }}
        >
          One place for affidavits and newspaper notices. Tell us what you need, pay securely,
          and download your document with a code. No account, no office visit.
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

      <ServiceTicker />
    </section>
  )
}
