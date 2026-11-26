import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Tone = 'light' | 'dark'

/** Small mono "label" that sits above headlines. */
export function Eyebrow({
  children, tone = 'light', className,
}: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em]',
        tone === 'dark' ? 'text-electric-300' : 'text-electric-600',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn('h-px w-6', tone === 'dark' ? 'bg-electric-300/70' : 'bg-electric-500/70')}
      />
      {children}
    </p>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: Tone
  /** Optional element (e.g. a CTA) shown beside a left-aligned heading. */
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow, title, description, align = 'left', tone = 'light', action, className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        !centered && action && 'sm:flex-row sm:items-end sm:justify-between',
        centered && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            'mt-4 text-4xl font-semibold leading-[1.02] text-balance sm:text-5xl',
            tone === 'dark' ? 'text-white' : 'text-foreground',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-5 text-base leading-relaxed text-pretty sm:text-lg',
              tone === 'dark' ? 'text-white/65' : 'text-muted',
              centered && 'mx-auto',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
