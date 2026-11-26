import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, FileText, Newspaper, MapPin, Zap, MessageCircle, Plus, X, ChevronDown, CornerDownLeft, Sparkles,
} from 'lucide-react'
import type { ServiceCategory, ServiceItem } from '../../types'
import { cn } from '../../lib/utils'
import { searchServices } from '../../lib/serviceSearch'
import { getServiceIcon, splitAffidavitName } from '../../lib/serviceIcons'
import { getWhatsAppLink } from '../../config/contact'
import {
  affidavitServices, newspaperServices, COVERED_STATES, AFFIDAVIT_STATE_PRICES, AFFIDAVIT_TURNAROUND,
  NEWSPAPER_TURNAROUND, formatNaira, getCheckoutPrice, getNewspaperPrice,
} from '../../data/services'

const PROMPTS = [
  'I need to change my name after marriage…',
  'I lost my SIM card and need a new line…',
  'Correct the date of birth on my certificate…',
  'Publish my name change in a newspaper…',
  'My name is spelt wrong on my documents…',
]

const QUICK_PICKS: { id: string; label: string }[] = [
  { id: 'change-of-name', label: 'Change of name' },
  { id: 'loss-of-sim', label: 'Lost SIM card' },
  { id: 'correction-of-dob', label: 'Date of birth' },
  { id: 'name-change-publication', label: 'Newspaper notice' },
]

const minNewspaperPrice = Math.min(...newspaperServices.map((s) => getNewspaperPrice(s.id) ?? s.price))

/** Types and deletes example requests, like someone thinking out loud. */
function useTypewriter(phrases: string[], enabled: boolean) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(phrases[0])
      return
    }
    let phrase = 0
    let length = 0
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const current = phrases[phrase]
      length += deleting ? -1 : 1
      setText(current.slice(0, length))

      let delay = deleting ? 18 : 38 + Math.random() * 40
      if (!deleting && length === current.length) {
        deleting = true
        delay = 1900
      } else if (deleting && length === 0) {
        deleting = false
        phrase = (phrase + 1) % phrases.length
        delay = 380
      }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 700)
    return () => clearTimeout(timer)
  }, [phrases, enabled])

  return text
}

function serviceTitle(service: ServiceItem) {
  return splitAffidavitName(service.name)
}

/**
 * The hero's "prompt box": describe what you need in plain words, pick a match,
 * choose a state, and jump straight into the right request form.
 */
export function HeroCommand() {
  const navigate = useNavigate()
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [category, setCategory] = useState<ServiceCategory>('affidavit')
  const [state, setState] = useState<string>(COVERED_STATES[0])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<ServiceItem | null>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false)

  const typed = useTypewriter(PROMPTS, !query && !focused)
  const trimmed = query.trim()

  const results = useMemo(() => {
    if (selected) return []
    if (trimmed) return searchServices(trimmed).slice(0, 6)
    return category === 'affidavit' ? affidavitServices : newspaperServices
  }, [selected, trimmed, category])

  const effectiveCategory = selected?.category ?? category
  const price = selected
    ? getCheckoutPrice(selected.category, selected.id, { coveredState: state })
    : effectiveCategory === 'affidavit'
      ? (AFFIDAVIT_STATE_PRICES[state] ?? 0)
      : minNewspaperPrice

  // Close the suggestions when clicking anywhere else.
  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  const choose = (service: ServiceItem) => {
    setSelected(service)
    setQuery(service.name)
    setCategory(service.category)
    setOpen(false)
  }

  const clear = () => {
    setSelected(null)
    setQuery('')
    setActive(0)
    inputRef.current?.focus()
  }

  const go = (service: ServiceItem | null = selected) => {
    const target = service ?? (trimmed ? results[0] ?? null : null)
    if (trimmed && !target) {
      setOpen(true)
      inputRef.current?.focus()
      return
    }
    const targetCategory = target?.category ?? category
    const params = new URLSearchParams()
    if (target) params.set('service', target.id)
    if (targetCategory === 'affidavit') params.set('state', state)
    navigate(`/${targetCategory}?${params.toString()}`)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    go()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (results.length ? (i + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter' && open && results[active]) {
      e.preventDefault()
      choose(results[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const showTypewriter = !query && !focused
  const activeId = open && results[active] ? `${listId}-${results[active].id}` : undefined

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-3xl text-left">
      {/* Soft halo behind the box */}
      <div aria-hidden className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-[3rem] bg-electric-300/30 blur-3xl" />

      <form
        onSubmit={onSubmit}
        role="search"
        aria-label="Find a service"
        className="relative rounded-[1.75rem] border border-white/80 bg-white/70 p-2 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_30px_80px_-30px_rgb(18_40_140/0.55)] backdrop-blur-2xl backdrop-saturate-150"
      >
        <div className="relative flex items-center gap-3 px-3 pb-1 pt-2.5 sm:px-4 sm:pt-3">
          <div className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label="Describe what you need"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={activeId}
              autoComplete="off"
              spellCheck={false}
              value={query}
              placeholder={focused ? 'Search affidavits and newspaper notices…' : ''}
              onChange={(e) => {
                setQuery(e.target.value)
                setSelected(null)
                setOpen(true)
                setActive(0)
              }}
              onFocus={() => {
                setFocused(true)
                setOpen(true)
              }}
              onBlur={() => setFocused(false)}
              onKeyDown={onKeyDown}
              className="h-10 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/35 sm:text-base"
            />
            {showTypewriter && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 flex max-w-full items-center overflow-hidden whitespace-nowrap text-[15px] text-ink/40 sm:text-base"
              >
                <span className="mr-px inline-block h-5 w-px animate-caret bg-electric-500" />
                {typed}
              </span>
            )}
          </div>
          {query && (
            <button
              type="button"
              onClick={clear}
              aria-label="Clear"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/40 transition hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 px-1 pb-0.5 pt-2 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              if (selected) clear()
              setOpen(true)
              inputRef.current?.focus()
            }}
            aria-label="Browse all services"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.04] text-ink/70 ring-1 ring-ink/[0.06] transition hover:bg-ink/[0.08] hover:text-ink"
          >
            <Plus className="h-[18px] w-[18px]" />
          </button>

          <div role="group" aria-label="Service type" className="flex h-10 items-center rounded-full bg-ink/[0.04] p-1 ring-1 ring-ink/[0.06]">
            {([
              { id: 'affidavit' as const, label: 'Affidavit', icon: FileText },
              { id: 'newspaper' as const, label: 'Newspaper', icon: Newspaper },
            ]).map((option) => {
              const on = effectiveCategory === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setCategory(option.id)
                    if (selected && selected.category !== option.id) clear()
                    setActive(0)
                  }}
                  className={cn(
                    'flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-all duration-300 sm:text-sm',
                    on ? 'bg-white text-ink shadow-[0_2px_8px_-2px_rgb(3_6_26/0.18)]' : 'text-ink/55 hover:text-ink',
                  )}
                >
                  <option.icon className={cn('h-4 w-4', on ? 'text-electric-500' : '')} />
                  {option.label}
                </button>
              )
            })}
          </div>

          {effectiveCategory === 'affidavit' && (
            <label className="relative flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-ink/[0.04] pl-3 pr-8 text-[13px] font-medium text-ink/80 ring-1 ring-ink/[0.06] transition hover:bg-ink/[0.08] sm:text-sm">
              <MapPin className="h-4 w-4 text-electric-500" />
              <span className="sr-only">State</span>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="cursor-pointer appearance-none bg-transparent pr-1 outline-none"
              >
                {COVERED_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-ink/40" />
            </label>
          )}

          <span className="hidden h-10 items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 text-sm font-medium text-ink/60 ring-1 ring-ink/[0.06] md:flex">
            <Zap className="h-3.5 w-3.5 fill-electric-300 text-electric-400" />
            {effectiveCategory === 'affidavit' ? AFFIDAVIT_TURNAROUND : NEWSPAPER_TURNAROUND}
          </span>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <span className="px-1.5 text-right leading-none">
              <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                {selected ? 'Total' : 'From'}
              </span>
              <span className="mt-1 block text-[15px] font-semibold tabular-nums text-ink">{formatNaira(price)}</span>
            </span>
            <a
              href={getWhatsAppLink(
                trimmed
                  ? `Hello Paddimi, I need help with: ${trimmed}`
                  : undefined,
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask us on WhatsApp"
              title="Ask us on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.04] text-ink/60 ring-1 ring-ink/[0.06] transition hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <button
              type="submit"
              aria-label={selected ? `Continue with ${selected.name}` : 'Continue'}
              className={cn(
                'group/send relative flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-electric-400 to-electric-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_10px_24px_-8px_rgb(53_99_245/0.8)] transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_14px_30px_-8px_rgb(53_99_245/0.95)]',
                selected ? 'px-5' : 'w-11',
              )}
            >
              {selected && <span className="text-sm font-semibold">Continue</span>}
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover/send:translate-x-0.5" />
              {selected && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-electric-400/40 [animation-iteration-count:2]" />}
            </button>
          </div>
        </div>
      </form>

      {open && !selected && (
        <div className="absolute inset-x-0 top-full z-40 mt-3 overflow-hidden rounded-3xl border border-ink/[0.06] bg-white shadow-[0_40px_80px_-24px_rgb(3_6_26/0.45)] animate-[fade-up_0.35s_var(--ease-spring)_both]">
          <p className="flex items-center justify-between px-5 pb-1 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">
            <span>{trimmed ? 'Best matches' : category === 'affidavit' ? 'All affidavits' : 'Newspaper publications'}</span>
            <span className="hidden items-center gap-1 sm:flex">
              <CornerDownLeft className="h-3 w-3" /> to select
            </span>
          </p>

          {results.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Services" className="max-h-[19rem] overflow-y-auto overscroll-contain p-2">
              {results.map((service, i) => {
                const Icon = getServiceIcon(service.icon)
                const { prefix, title } = serviceTitle(service)
                const itemPrice = getCheckoutPrice(service.category, service.id, { coveredState: state })
                return (
                  <li
                    key={service.id}
                    id={`${listId}-${service.id}`}
                    role="option"
                    aria-selected={i === active}
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => choose(service)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors',
                      i === active ? 'bg-electric-50' : 'hover:bg-ink/[0.03]',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors',
                        i === active ? 'bg-electric-500 text-white ring-electric-500' : 'bg-white text-electric-600 ring-ink/[0.08]',
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      {prefix && <span className="block text-[11px] text-ink/45">{prefix}</span>}
                      <span className="block truncate text-sm font-semibold text-ink">{title}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-sm font-semibold tabular-nums text-ink">{formatNaira(itemPrice)}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink/40">
                        {service.category === 'affidavit' ? 'Affidavit' : 'Newspaper'}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div id={listId} role="listbox" aria-label="Services" className="px-5 pb-5 pt-2">
              <p className="text-sm text-ink/70">
                No exact match for <span className="font-semibold text-ink">“{trimmed}”</span>. Two ways forward:
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    const custom = affidavitServices.find((s) => s.id === 'customized-affidavit')
                    if (custom) choose(custom)
                  }}
                  className="flex items-center gap-3 rounded-2xl bg-electric-50 p-3 text-left ring-1 ring-electric-100 transition hover:ring-electric-300"
                >
                  <Sparkles className="h-5 w-5 shrink-0 text-electric-600" />
                  <span>
                    <span className="block text-sm font-semibold text-ink">Customized Affidavit</span>
                    <span className="block text-xs text-ink/55">Describe exactly what it should state</span>
                  </span>
                </button>
                <a
                  href={getWhatsAppLink(`Hello Paddimi, I need help with: ${trimmed}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-[#25D366]/10 p-3 ring-1 ring-[#25D366]/20 transition hover:ring-[#25D366]/50"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#1EBE5A]" />
                  <span>
                    <span className="block text-sm font-semibold text-ink">Ask on WhatsApp</span>
                    <span className="block text-xs text-ink/55">We’ll tell you what you need</span>
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="mr-1 text-ink/45">Popular:</span>
        {QUICK_PICKS.map(({ id, label }) => {
          const service = [...affidavitServices, ...newspaperServices].find((s) => s.id === id)
          if (!service) return null
          const Icon = getServiceIcon(service.icon)
          return (
            <button
              key={id}
              type="button"
              onClick={() => choose(service)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all duration-300',
                selected?.id === id
                  ? 'border-electric-300 bg-white text-electric-700 shadow-[0_6px_16px_-8px_rgb(53_99_245/0.6)]'
                  : 'border-white/80 bg-white/50 text-ink/70 backdrop-blur hover:bg-white hover:text-ink',
              )}
            >
              <Icon className="h-3.5 w-3.5 text-electric-500" />
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
