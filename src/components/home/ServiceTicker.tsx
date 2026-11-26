import { Sparkle } from 'lucide-react'
import { affidavitServices, newspaperServices } from '../../data/services'
import { splitAffidavitName } from '../../lib/serviceIcons'

const items = [
  ...affidavitServices.map((s) => splitAffidavitName(s.name).title),
  ...newspaperServices.map((s) => s.name),
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-lg font-semibold tracking-tight text-brand-900 sm:text-xl"
        >
          {item}
          <Sparkle className="h-4 w-4 fill-brand-900/70 text-brand-900/70" aria-hidden />
        </li>
      ))}
    </ul>
  )
}

/** Tilted gold marquee of every service we offer — bridges the dark hero and light page. */
export function ServiceTicker() {
  return (
    <section
      aria-label="Services we offer"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-ink from-50% to-surface to-50% py-6"
    >
      <div className="-mx-4 -rotate-[1.5deg] gradient-gold py-4 shadow-glow-gold">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}
