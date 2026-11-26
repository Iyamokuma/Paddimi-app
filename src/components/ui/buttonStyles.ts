import { cn } from '../../lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'gold'
  | 'light'
  | 'electric'
  | 'glass'
  | 'dark'
  | 'whatsapp'
  | 'success'

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

const base = [
  'group/btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold',
  'transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-300 ease-spring',
  'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
  'disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none',
].join(' ')

const variants: Record<ButtonVariant, string> = {
  primary: [
    'bg-gradient-to-b from-brand-400 to-brand-500 text-white',
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_24px_-12px_rgb(59_30_84/0.8)]',
    'hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_16px_32px_-12px_rgb(124_58_237/0.6)]',
  ].join(' '),
  secondary: 'border border-brand-100 bg-brand-50 text-brand-600 hover:border-brand-200 hover:bg-brand-100',
  outline: 'border border-border bg-white text-foreground shadow-soft hover:border-brand-300 hover:text-brand-600',
  ghost: 'text-muted hover:bg-brand-50 hover:text-brand-600 hover:translate-y-0',
  gold: [
    'shine gradient-gold text-brand-900',
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_28px_-10px_rgb(201_164_92/0.75)]',
    'hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_18px_38px_-12px_rgb(201_164_92/0.9)]',
  ].join(' '),
  // White pill — the primary CTA on dark / night backgrounds.
  light: [
    'bg-white text-ink',
    'shadow-[inset_0_-1px_0_rgb(3_6_26/0.08),0_10px_30px_-12px_rgb(188_207_255/0.55)]',
    'hover:bg-electric-50 hover:shadow-[inset_0_-1px_0_rgb(3_6_26/0.08),0_16px_40px_-12px_rgb(188_207_255/0.75)]',
  ].join(' '),
  // Electric-blue pill — the primary CTA on light backgrounds.
  electric: [
    'shine bg-gradient-to-b from-electric-400 to-electric-600 text-white',
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_30px_-12px_rgb(53_99_245/0.75)]',
    'hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.32),0_18px_40px_-12px_rgb(53_99_245/0.9)]',
  ].join(' '),
  glass: 'glass-dark text-white hover:bg-white/12 hover:border-white/25',
  dark: [
    'bg-ink text-white',
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_10px_24px_-12px_rgb(13_7_22/0.8)]',
    'hover:bg-ink-3',
  ].join(' '),
  whatsapp: 'bg-[#25D366] text-white shadow-glow-green hover:bg-[#1EBE5A]',
  success: 'bg-gradient-to-b from-green-300 to-green-400 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_28px_-12px_rgb(61_148_112/0.8)] hover:from-green-300 hover:to-green-300',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-7 text-[15px]',
  xl: 'h-15 px-8 text-base',
}

/**
 * Class string for button styling — use on a <Link>/<a> so links get the
 * button look without nesting a <button> inside an anchor.
 */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className)
}
