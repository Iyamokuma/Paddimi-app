import { Link } from 'react-router-dom'
import { MousePointerClick, FilePen, MailCheck, Download, ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { buttonClasses } from '../ui/buttonStyles'
import { affidavitServices, newspaperServices, AFFIDAVIT_TURNAROUND } from '../../data/services'

const steps = [
  {
    icon: MousePointerClick,
    title: 'Choose your service',
    desc: `Pick from ${affidavitServices.length} affidavit types or ${newspaperServices.length} newspaper publications.`,
    tint: 'from-brand-400 to-brand-500',
  },
  {
    icon: FilePen,
    title: 'Fill in & pay',
    desc: 'Enter the exact details required, add a photo or documents, then pay by card, transfer or USSD.',
    tint: 'from-indigo-400 to-indigo-600',
  },
  {
    icon: MailCheck,
    title: 'Get your code',
    desc: 'A 4-character redemption code lands in your email — and by SMS if you add a phone number.',
    tint: 'from-electric-400 to-electric-600',
  },
  {
    icon: Download,
    title: 'Download',
    desc: 'When it’s ready, enter your code on this site and download. Electronic delivery only.',
    tint: 'from-green-400 to-green-600',
  },
]

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-light mask-radial" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title={<>Four taps from request <span className="accent text-gradient-brand">to download.</span></>}
            description="Fully digital from start to finish — no queues, no paperwork runs, no physical office visits."
          />
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[12%] right-[12%] top-12 hidden h-px bg-gradient-to-r from-brand-200 via-electric-300 to-green-300 lg:block"
          />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110}>
                <div className="group relative h-full rounded-3xl border border-border bg-white/80 p-6 shadow-soft backdrop-blur transition-all duration-500 ease-spring hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${step.tint} text-white shadow-[0_12px_24px_-10px_rgb(59_30_84/0.6)] transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-105`}
                    >
                      <step.icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-4xl font-bold text-brand-100 transition-colors group-hover:text-electric-200">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={200}>
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-electric-50 p-6 text-center sm:flex-row sm:p-7 sm:text-left">
            <div>
              <p className="font-display text-xl font-semibold">Ready to begin?</p>
              <p className="mt-1 text-sm text-muted">Affidavits are ready in about {AFFIDAVIT_TURNAROUND} after payment.</p>
            </div>
            <Link to="/affidavit" className={buttonClasses({ variant: 'dark', size: 'lg' })}>
              Start my affidavit
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
