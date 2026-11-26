import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

interface LogoProps {
  variant?: 'full' | 'icon' | 'compact'
  /** `light` = for dark backgrounds (white wordmark). */
  tone?: 'dark' | 'light'
  className?: string
  linkToHome?: boolean
}

export function Logo({ variant = 'full', tone = 'dark', className, linkToHome = true }: LogoProps) {
  const light = tone === 'light'

  const content = (
    <>
      {variant === 'icon' && (
        <img
          src="/logo-icon.png"
          alt="Paddimi Multi Concepts"
          className={cn('h-10 w-auto object-contain', className)}
        />
      )}

      {variant === 'compact' && (
        <div className={cn('flex items-center gap-2.5', className)}>
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] bg-white transition-transform duration-500 ease-spring group-hover/logo:-rotate-6 group-hover/logo:scale-105',
              light ? 'shadow-[0_8px_24px_-8px_rgb(201_164_92/0.6)]' : 'shadow-soft ring-1 ring-brand-100',
            )}
          >
            <img src="/logo-icon.png" alt="" aria-hidden className="h-7 w-auto object-contain" />
          </span>
          <span className="leading-none">
            <span
              className={cn(
                'block font-display text-[17px] font-bold tracking-tight',
                light ? 'text-white' : 'text-brand-600',
              )}
            >
              PADDIMI
            </span>
            <span
              className={cn(
                'mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.28em]',
                light ? 'text-gold-300' : 'text-gold-600',
              )}
            >
              Multi Concepts
            </span>
          </span>
        </div>
      )}

      {variant === 'full' && (
        <img
          src="/logo.png"
          alt="Paddimi Multi Concepts"
          className={cn('h-auto w-auto max-h-16 object-contain', className)}
        />
      )}
    </>
  )

  if (linkToHome) {
    return (
      <Link
        to="/"
        aria-label="Paddimi Multi Concepts — home"
        className="group/logo inline-flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
      >
        {content}
      </Link>
    )
  }

  return <div className={cn('group/logo inline-flex shrink-0 items-center', className)}>{content}</div>
}
