import { cn } from '../../lib/utils'

type BadgeVariant = 'default' | 'success' | 'warning' | 'info' | 'dark'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  /** Show a small status dot before the label. */
  dot?: boolean
  className?: string
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-brand-50 text-brand-600 ring-brand-100',
  success: 'bg-green-50 text-green-600 ring-green-200',
  warning: 'bg-gold-50 text-gold-700 ring-gold-200',
  info: 'bg-electric-50 text-electric-700 ring-electric-200',
  dark: 'bg-white/10 text-white ring-white/15',
}

const dots: Record<BadgeVariant, string> = {
  default: 'bg-brand-400',
  success: 'bg-green-400',
  warning: 'bg-gold-500',
  info: 'bg-electric-500',
  dark: 'bg-gold-300',
}

export function Badge({ children, variant = 'default', dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
        variants[variant],
        className,
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dots[variant])} aria-hidden />}
      {children}
    </span>
  )
}
