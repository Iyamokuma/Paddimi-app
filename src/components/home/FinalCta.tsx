import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Newspaper } from 'lucide-react'
import { Eyebrow } from '../ui/SectionHeading'
import { Starfield } from '../ui/Starfield'
import { Reveal } from '../ui/Reveal'
import { buttonClasses } from '../ui/buttonStyles'
import { getWhatsAppLink } from '../../config/contact'
import { AFFIDAVIT_TURNAROUND } from '../../data/services'

export function FinalCta() {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-aurora px-6 py-16 text-center text-white shadow-lift sm:px-12 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <Starfield streaks={5} fadeFrom={0.75} />
          </div>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
          <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 animate-aurora rounded-full bg-violet-500/25 blur-3xl" />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 -z-10 h-80 w-80 animate-aurora rounded-full bg-electric-400/25 blur-3xl"
            style={{ animationDelay: '-7s' }}
          />
          {/* Decorative orbit rings */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/10" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

          <Eyebrow tone="dark" className="justify-center">Ready when you are</Eyebrow>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-[1.0] text-balance sm:text-6xl">
            Your affidavit could be ready{' '}
            <span className="accent text-gradient-sky">before your tea cools.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60">
            No account and no queue. Start now and have your sworn affidavit in about {AFFIDAVIT_TURNAROUND}.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/affidavit" className={buttonClasses({ variant: 'light', size: 'xl', className: 'w-full sm:w-auto' })}>
              Start my affidavit
              <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
            </Link>
            <Link to="/newspaper" className={buttonClasses({ variant: 'glass', size: 'xl', className: 'w-full sm:w-auto' })}>
              <Newspaper className="h-5 w-5 text-electric-300" />
              Publish a notice
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'whatsapp', size: 'xl', className: 'w-full sm:w-auto' })}
            >
              <MessageCircle className="h-5 w-5" />
              Chat with us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
