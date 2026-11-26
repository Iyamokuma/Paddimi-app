import { affidavitServices, newspaperServices } from '../../data/services'
import { getServiceIcon, splitAffidavitName } from '../../lib/serviceIcons'

const items = [...affidavitServices, ...newspaperServices].map((s) => ({
  id: s.id,
  label: splitAffidavitName(s.name).title,
  Icon: getServiceIcon(s.icon),
}))

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map(({ id, label, Icon }) => (
        <li
          key={id}
          className="flex items-center gap-2.5 whitespace-nowrap px-7 font-display text-[17px] font-medium tracking-[-0.02em] text-ink/45 transition-colors duration-300 hover:text-ink sm:text-lg"
        >
          <Icon className="h-[18px] w-[18px] text-ink/30" strokeWidth={1.75} aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  )
}

/** Quiet, logo-cloud style marquee of every service — sits on the hero's pale horizon. */
export function ServiceTicker() {
  return (
    <div aria-label="Services we offer" role="region" className="relative pb-14 sm:pb-20">
      <p className="px-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40 sm:text-[11px] sm:tracking-[0.24em]">
        Affidavits & notices for every life moment
      </p>
      <div className="group mt-6 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee-slow group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
