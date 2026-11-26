import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, FileText, Newspaper, FileCheck, Info, Wand2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import {
  affidavitServices, newspaperServices, formatNaira,
  AFFIDAVIT_TURNAROUND, AFFIDAVIT_STATE_PRICES,
} from '../../data/services'
import { NEWSPAPER_OPTIONS } from '../../data/newspaperFields'
import { getServiceIcon, splitAffidavitName } from '../../lib/serviceIcons'

type Tab = 'affidavit' | 'newspaper'

const minAffidavitPrice = Math.min(...Object.values(AFFIDAVIT_STATE_PRICES))

const tabs: { id: Tab; label: string; count: number; icon: typeof FileText }[] = [
  { id: 'affidavit', label: 'Affidavits', count: affidavitServices.length, icon: FileText },
  { id: 'newspaper', label: 'Publications', count: newspaperServices.length, icon: Newspaper },
]

function AffidavitGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {affidavitServices.map((service, i) => {
        const Icon = getServiceIcon(service.icon)
        const { prefix, title } = splitAffidavitName(service.name)
        const custom = service.id === 'customized-affidavit'

        return (
          <Reveal as="li" key={service.id} delay={(i % 3) * 70}>
            <Link
              to={`/affidavit?service=${service.id}`}
              className={cn(
                'group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-500 ease-spring hover:-translate-y-1',
                custom
                  ? 'border-transparent bg-ink text-white shadow-lift'
                  : 'border-border bg-white shadow-soft hover:border-brand-200 hover:shadow-lift',
              )}
            >
              {custom && (
                <>
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-electric-400/30 blur-2xl" />
                  <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-radial" />
                </>
              )}
              <div className="relative flex items-start justify-between">
                <span
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 ease-spring group-hover:-rotate-6',
                    custom
                      ? 'gradient-electric text-white'
                      : 'bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white',
                  )}
                >
                  {custom ? <Wand2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </span>
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100',
                    custom ? 'bg-white/10 text-electric-200' : 'bg-electric-50 text-electric-700',
                  )}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <p
                className={cn(
                  'relative mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]',
                  custom ? 'text-electric-300' : 'text-muted',
                )}
              >
                {custom ? 'Can’t find yours?' : prefix ?? 'Affidavit'}
              </p>
              <h3 className="relative mt-1 text-lg font-semibold leading-snug">{title}</h3>
              <p className={cn('relative mt-2 line-clamp-2 text-sm leading-relaxed', custom ? 'text-white/60' : 'text-muted')}>
                {service.description}
              </p>

              <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs font-semibold">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-1',
                    custom ? 'bg-white/10 text-green-200' : 'bg-green-50 text-green-600',
                  )}
                >
                  <Clock className="h-3 w-3" />
                  {AFFIDAVIT_TURNAROUND}
                </span>
                <span
                  className={cn(
                    'inline-flex rounded-full px-2.5 py-1',
                    custom ? 'bg-white/10 text-white/80' : 'bg-brand-50 text-brand-600',
                  )}
                >
                  from {formatNaira(minAffidavitPrice)}
                </span>
              </div>
            </Link>
          </Reveal>
        )
      })}
    </ul>
  )
}

function NewspaperGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {newspaperServices.map((service, i) => {
        const Icon = getServiceIcon(service.icon, Newspaper)
        return (
          <Reveal as="li" key={service.id} delay={(i % 3) * 70}>
            <Link
              to={`/newspaper?service=${service.id}`}
              className="group relative flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft transition-all duration-500 ease-spring hover:-translate-y-1 hover:border-electric-200 hover:shadow-lift"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-electric-50 text-electric-700 transition-all duration-500 ease-spring group-hover:-rotate-6 group-hover:bg-electric-400 group-hover:text-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-brand-600">
                  {formatNaira(service.price)}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug">{service.name}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{service.description}</p>

              {service.requiredDocuments && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {service.requiredDocuments.map((doc) => (
                    <li key={doc} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-600">
                      <FileCheck className="h-3 w-3" />
                      {doc}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex items-center justify-between pt-5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-green-600">
                  <Clock className="h-3 w-3" />
                  {service.turnaround}
                </span>
                <span className="inline-flex items-center gap-1 text-brand-500 transition group-hover:gap-2">
                  Place notice <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        )
      })}

      <Reveal as="li" delay={140}>
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-electric-300 bg-electric-50/60 p-6">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-electric-700 shadow-soft">
              <Info className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">Where we publish</h3>
            <ul className="mt-3 space-y-2">
              {NEWSPAPER_OPTIONS.map((paper) => (
                <li key={paper.value} className="flex items-center gap-2 font-display text-xl font-semibold text-brand-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-500" />
                  {paper.label}
                </li>
              ))}
            </ul>
          </div>
          {NEWSPAPER_OPTIONS.some((paper) => paper.value === 'the-guardian') && (
            <p className="mt-5 text-xs leading-relaxed text-electric-700">
              Heads-up: The Guardian publishes name-change notices on Wednesdays and Saturdays only.
            </p>
          )}
        </div>
      </Reveal>
    </ul>
  )
}

export function ServicesShowcase() {
  const [tab, setTab] = useState<Tab>('affidavit')

  return (
    <section id="services" className="relative bg-gradient-to-b from-brand-50/70 to-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title={<>Every document you need, <span className="accent text-gradient-brand">one tap away.</span></>}
            description="Each request form captures exactly the fields your affidavit or notice requires — nothing more, nothing missing."
            action={
              <div role="tablist" aria-label="Service type" className="inline-flex rounded-full bg-white p-1.5 shadow-soft ring-1 ring-border">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls={`panel-${t.id}`}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5',
                      tab === t.id ? 'bg-ink text-white shadow-[0_8px_20px_-8px_rgb(13_7_22/0.7)]' : 'text-muted hover:text-foreground',
                    )}
                  >
                    <t.icon className="h-4 w-4" />
                    {t.label}
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                        tab === t.id ? 'bg-electric-300 text-ink' : 'bg-brand-50 text-brand-500',
                      )}
                    >
                      {t.count}
                    </span>
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>

        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-12">
          {tab === 'affidavit' ? <AffidavitGrid /> : <NewspaperGrid />}
        </div>
      </div>
    </section>
  )
}
