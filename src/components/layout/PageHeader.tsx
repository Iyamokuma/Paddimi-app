import { type ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Starfield } from '../ui/Starfield'

interface PageHeaderProps {
  title: string
  description?: string
  icon?: ReactNode
  className?: string
  /** Small mono label shown in a chip above the title. */
  eyebrow?: string
  /** Words appended to the title in the italic accent style. */
  accent?: string
  children?: ReactNode
}

export function PageHeader({
  title, description, icon, className, eyebrow, accent, children,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-aurora pb-24 pt-32 text-white sm:pb-32 sm:pt-40',
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Starfield streaks={5} fadeFrom={0.7} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 animate-aurora rounded-full bg-electric-500/25 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-aurora rounded-full bg-violet-500/20 blur-3xl"
        style={{ animationDelay: '-6s' }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        {eyebrow ? (
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full glass-dark py-1.5 pl-2 pr-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
            {icon && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-electric-300/15 text-electric-300 [&>svg]:h-3.5 [&>svg]:w-3.5">
                {icon}
              </span>
            )}
            {eyebrow}
          </span>
        ) : (
          icon && (
            <span className="mx-auto flex h-14 w-14 animate-fade-up items-center justify-center rounded-2xl border-gradient glass-dark text-electric-300">
              {icon}
            </span>
          )
        )}

        <h1
          className="mt-6 animate-blur-in text-4xl font-medium leading-[1.0] text-balance sm:text-6xl"
          style={{ animationDelay: '80ms' }}
        >
          {title}
          {accent && (
            <>
              {' '}
              <span className="accent text-gradient-sky">{accent}</span>
            </>
          )}
        </h1>

        {description && (
          <p
            className="mx-auto mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-white/65 text-pretty sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            {description}
          </p>
        )}

        {children && (
          <div className="animate-fade-up" style={{ animationDelay: '240ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
