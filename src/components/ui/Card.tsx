import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  selected?: boolean
  onClick?: () => void
}

export function Card({ children, className, hover, selected, onClick }: CardProps) {
  const Component = onClick ? 'button' : 'div'

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-pressed={onClick && selected !== undefined ? selected : undefined}
      className={cn(
        'relative rounded-3xl border border-border bg-surface-elevated p-6 text-left shadow-soft',
        'transition-[transform,box-shadow,border-color,background-color] duration-300 ease-spring',
        hover && 'cursor-pointer hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift',
        selected && 'border-brand-400 bg-brand-50/40 shadow-glow-brand ring-4 ring-brand-400/15',
        onClick && 'w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-300/50',
        className,
      )}
    >
      {children}
    </Component>
  )
}
