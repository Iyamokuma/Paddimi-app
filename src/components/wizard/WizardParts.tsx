import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/utils'

/** Title + description at the top of each wizard step. */
export function StepHeading({
  title, description, aside,
}: { title: string; description?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-2xl font-semibold leading-tight sm:text-[1.75rem]">{title}</h2>
        {description && <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  )
}

/** Labelled group of fields inside a step. */
export function FieldGroup({
  title, description, icon: Icon, children,
}: { title: string; description?: string; icon?: LucideIcon; children: ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-border bg-surface/60 p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-center gap-3">
        {Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-500 shadow-soft ring-1 ring-border">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div>
          <p className="font-display text-base font-semibold leading-tight">{title}</p>
          {description && <p className="text-xs text-muted">{description}</p>}
        </div>
      </div>
      {children}
    </fieldset>
  )
}

function SelectIndicator({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ease-spring',
        selected ? 'scale-100 border-brand-500 bg-brand-500 text-white' : 'border-border bg-white text-transparent',
      )}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={3} />
    </span>
  )
}

interface ChoiceTileProps {
  selected: boolean
  onSelect: () => void
  title: string
  subtitle?: string
  meta?: ReactNode
  icon?: LucideIcon
}

/** Large radio-style tile (states, newspapers). Use inside role="radiogroup". */
export function ChoiceTile({ selected, onSelect, title, subtitle, meta, icon: Icon }: ChoiceTileProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        'group relative flex w-full flex-col items-start rounded-3xl border-2 p-5 text-left transition-all duration-300 ease-spring hover:-translate-y-0.5',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-300/50',
        selected
          ? 'border-brand-400 bg-brand-50/70 shadow-glow-brand'
          : 'border-border bg-white hover:border-brand-200 hover:shadow-soft',
      )}
    >
      <div className="flex w-full items-start justify-between">
        {Icon && (
          <span
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300',
              selected ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-500',
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
        )}
        <SelectIndicator selected={selected} />
      </div>
      <p className="mt-4 font-display text-xl font-semibold leading-tight">{title}</p>
      {subtitle && <p className="mt-1 text-xs leading-relaxed text-muted">{subtitle}</p>}
      {meta && <div className="mt-3">{meta}</div>}
    </button>
  )
}

interface ServiceOptionProps {
  selected: boolean
  onSelect: () => void
  icon: LucideIcon
  prefix?: string | null
  title: string
  description: string
  children?: ReactNode
}

/** Selectable service card used in the "choose type" steps. */
export function ServiceOption({
  selected, onSelect, icon: Icon, prefix, title, description, children,
}: ServiceOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'group flex w-full items-start gap-4 rounded-3xl border-2 p-4 text-left transition-all duration-300 ease-spring hover:-translate-y-0.5 sm:p-5',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-300/50',
        selected
          ? 'border-brand-400 bg-brand-50/70 shadow-glow-brand'
          : 'border-border bg-white hover:border-brand-200 hover:shadow-soft',
      )}
    >
      <span
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ease-spring group-hover:-rotate-6',
          selected ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-500 group-hover:bg-brand-100',
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        {prefix && (
          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{prefix}</span>
        )}
        <span className="block font-display text-[15px] font-semibold leading-snug text-foreground">{title}</span>
        <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{description}</span>
        {children}
      </span>
      {selected ? (
        <SelectIndicator selected />
      ) : (
        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-300 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
      )}
    </button>
  )
}

/** Styled terms-and-conditions agreement checkbox. */
export function TermsCheckbox({
  checked, onChange,
}: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label
      className={cn(
        'mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors duration-300',
        checked ? 'border-green-200 bg-green-50/70' : 'border-dashed border-border bg-white hover:border-brand-200',
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-400/25',
          checked ? 'border-green-400 bg-green-400 text-white' : 'border-brand-200 bg-white text-transparent',
        )}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      <span className="text-sm leading-relaxed text-muted">
        I have read and agree to Paddimi&apos;s{' '}
        <Link
          to="/terms"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-brand-500 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500"
          onClick={(e) => e.stopPropagation()}
        >
          Terms &amp; Conditions
        </Link>
        .
      </span>
    </label>
  )
}
