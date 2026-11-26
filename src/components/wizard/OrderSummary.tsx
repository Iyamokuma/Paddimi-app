import type { ReactNode } from 'react'
import { ShieldCheck, Mail, KeyRound, MessageCircle, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { formatNaira, CODE_VALIDITY } from '../../data/services'
import { getWhatsAppLink } from '../../config/contact'

export interface SummaryRow {
  label: string
  value?: ReactNode
}

interface OrderSummaryProps {
  kind: string
  icon: LucideIcon
  serviceName?: string
  rows: SummaryRow[]
  total: number
  step: number
  totalSteps: number
}

const assurances = [
  { icon: ShieldCheck, text: 'Secure checkout — card, transfer or USSD' },
  { icon: Mail, text: 'Redemption code emailed instantly' },
  { icon: KeyRound, text: `Download anytime for ${CODE_VALIDITY}` },
]

/** Sticky live receipt shown beside the wizard on large screens. */
export function OrderSummary({
  kind, icon: Icon, serviceName, rows, total, step, totalSteps,
}: OrderSummaryProps) {
  const progress = Math.round(((step - 1) / (totalSteps - 1)) * 100)

  return (
    <div className="space-y-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink p-6 text-white shadow-lift">
        <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-electric-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 -z-10 h-48 w-48 rounded-full bg-electric-600/30 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />

        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-electric-300">Order summary</p>
          <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] text-white/70">{progress}%</span>
        </div>

        <div className="mt-5 flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl gradient-electric text-white">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-white/50">{kind}</p>
            <p className="font-display text-lg font-semibold leading-snug">
              {serviceName ?? <span className="text-white/40">Not chosen yet</span>}
            </p>
          </div>
        </div>

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-electric-300 via-electric-200 to-green-300 transition-[width] duration-700 ease-spring"
            style={{ width: `${Math.max(progress, 4)}%` }}
          />
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          {rows.map((row) => (
            <div key={row.label} className="flex items-start justify-between gap-4">
              <dt className="text-white/50">{row.label}</dt>
              <dd className="text-right font-medium">{row.value ?? <span className="text-white/30">—</span>}</dd>
            </div>
          ))}
        </dl>

        <div className="my-5 border-t border-dashed border-white/15" />

        <div className="flex items-end justify-between">
          <span className="text-sm text-white/60">Total</span>
          <span className="font-display text-3xl font-bold tracking-tight">
            {total > 0 ? formatNaira(total) : <span className="text-white/30">—</span>}
          </span>
        </div>
      </div>

      <ul className="space-y-2.5 rounded-3xl border border-border bg-white p-5 text-sm shadow-soft">
        {assurances.map((item) => (
          <li key={item.text} className="flex items-center gap-3 text-muted">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-500">
              <item.icon className="h-4 w-4" />
            </span>
            {item.text}
          </li>
        ))}
      </ul>

      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 rounded-3xl border border-border bg-white p-4 shadow-soft transition hover:border-[#25D366]/40 hover:shadow-lift"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#25D366] text-white">
          <MessageCircle className="h-5 w-5" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">Need a hand?</span>
          <span className="block text-xs text-muted">Chat with us on WhatsApp</span>
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#25D366]" />
      </a>
    </div>
  )
}
