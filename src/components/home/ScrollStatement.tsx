import { useRef, type CSSProperties } from 'react'
import { useScrollProgress } from '../../lib/useScrollProgress'
import { Reveal } from '../ui/Reveal'
import { Eyebrow } from '../ui/SectionHeading'
import {
  affidavitServices, newspaperServices, AFFIDAVIT_TURNAROUND, NEWSPAPER_TURNAROUND,
} from '../../data/services'

/** Words wrapped in [brackets] get the electric highlight once lit. */
const STATEMENT = `Getting an affidavit used to mean a day off work, a long queue at the court and a second trip to collect it. Paddimi puts the whole thing [on your phone]: choose a service, pay securely, and download your document in [${AFFIDAVIT_TURNAROUND}.]`

// "[on your phone]:" → highlighted words, with trailing punctuation kept on the last one.
const tokens = (STATEMENT.match(/\[[^\]]+\]\S*|\S+/g) ?? []).flatMap((chunk) => {
  const match = chunk.match(/^\[([^\]]+)\](\S*)$/)
  if (!match) return [{ word: chunk, highlight: false, tail: '' }]
  const parts = match[1].split(' ')
  return parts.map((w, i) => ({ word: w, highlight: true, tail: i === parts.length - 1 ? match[2] : '' }))
})

const [affidavitN, affidavitUnit] = AFFIDAVIT_TURNAROUND.split(' ')
const [newspaperN, newspaperUnit] = NEWSPAPER_TURNAROUND.split(' ')

const stats = [
  { value: String(affidavitServices.length), unit: '', label: 'Affidavit types' },
  { value: String(newspaperServices.length), unit: '', label: 'Publication types' },
  { value: affidavitN, unit: affidavitUnit, label: 'Affidavit turnaround' },
  { value: newspaperN, unit: newspaperUnit, label: 'Publication turnaround' },
]

/** A sentence that lights up word by word as it scrolls through the viewport. */
export function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollProgress(ref, { start: 0.85, end: 0.5 })

  return (
    <section className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Eyebrow>A better way</Eyebrow>
        <p
          ref={ref}
          className="mt-8 font-display text-[1.9rem] font-medium leading-[1.18] tracking-[-0.035em] text-ink sm:text-5xl sm:leading-[1.12]"
          style={{ '--n': tokens.length } as CSSProperties}
        >
          <span className="sr-only">{STATEMENT.replace(/[[\]]/g, '')}</span>
          <span aria-hidden>
            {tokens.map(({ word, highlight, tail }, i) => (
              <span
                key={i}
                style={{
                  '--i': i,
                  opacity: 'calc(0.14 + 0.86 * clamp(0, (var(--p, 1) * (var(--n) + 4) - var(--i)) / 4, 1))',
                  transition: 'opacity 120ms linear',
                } as CSSProperties}
              >
                <span className={highlight ? 'text-gradient-brand' : undefined}>{word}</span>
                {tail}{' '}
              </span>
            ))}
          </span>
        </p>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="bg-surface-elevated px-6 py-7 sm:py-9">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{stat.label}</dt>
              <dd className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                {stat.value}
                {stat.unit && <span className="accent ml-2 text-2xl font-medium text-electric-500 sm:text-3xl">{stat.unit}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
