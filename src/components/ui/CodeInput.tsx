import { useRef, useState } from 'react'
import { cn } from '../../lib/utils'

interface CodeInputProps {
  value: string
  onChange: (value: string) => void
  /** Fired once when the last character is entered. */
  onComplete?: (value: string) => void
  length?: number
  tone?: 'light' | 'dark'
  state?: 'idle' | 'error' | 'success'
  autoFocus?: boolean
  id?: string
  /** Accessible label (visually hidden). */
  label?: string
  className?: string
}

const tones = {
  light: {
    box: 'border-border bg-white text-brand-600 shadow-soft',
    filled: 'border-brand-300 bg-brand-50/60',
    active: 'border-brand-400 ring-4 ring-brand-400/15',
    placeholder: 'bg-brand-200',
  },
  dark: {
    box: 'border-white/15 bg-white/[0.04] text-white',
    filled: 'border-electric-300/50 bg-white/10 text-electric-100',
    active: 'border-electric-300 ring-4 ring-electric-300/20 shadow-glow-electric',
    placeholder: 'bg-white/25',
  },
}

/**
 * Redemption-code entry rendered as individual character boxes.
 * A single transparent <input> sits on top so paste, mobile keyboards and
 * SMS one-time-code autofill all work natively.
 */
export function CodeInput({
  value, onChange, onComplete, length = 4, tone = 'light', state = 'idle',
  autoFocus, id, label = 'Redemption code', className,
}: CodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  const t = tones[tone]
  const activeIndex = Math.min(value.length, length - 1)

  const handleChange = (raw: string) => {
    const next = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, length)
    onChange(next)
    if (next.length === length && value.length < length) onComplete?.(next)
  }

  return (
    <div className={cn('relative inline-flex gap-2.5 sm:gap-3', className)}>
      {Array.from({ length }).map((_, i) => {
        const char = value[i]
        const isActive = focused && i === activeIndex
        return (
          <div
            key={i}
            aria-hidden
            className={cn(
              'flex h-16 w-14 items-center justify-center rounded-2xl border-2 font-mono text-[28px] font-bold transition-all duration-200 ease-spring sm:h-[4.5rem] sm:w-16 sm:text-3xl',
              t.box,
              char && t.filled,
              isActive && t.active,
              state === 'error' && 'border-rose-400 ring-4 ring-rose-400/15',
              state === 'success' && 'border-green-300 ring-4 ring-green-300/20',
            )}
          >
            {char ? (
              <span key={`${i}-${char}`} className="animate-pop">{char}</span>
            ) : isActive ? (
              <span className="h-8 w-[3px] animate-blink rounded-full bg-current opacity-80" />
            ) : (
              <span className={cn('h-2 w-2 rounded-full', t.placeholder)} />
            )}
          </div>
        )
      })}
      <input
        ref={inputRef}
        id={id}
        aria-label={label}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        maxLength={length}
        autoFocus={autoFocus}
        autoComplete="one-time-code"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
        inputMode="text"
        className="absolute inset-0 h-full w-full cursor-text rounded-2xl text-base opacity-0 caret-transparent"
      />
    </div>
  )
}
