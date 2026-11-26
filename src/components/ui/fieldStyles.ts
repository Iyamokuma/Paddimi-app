import { cn } from '../../lib/utils'

/** Shared look for Input / Select / Textarea so every field feels the same. */
export const fieldControl = cn(
  'w-full rounded-2xl border border-border bg-white px-4 text-[15px] text-foreground shadow-[0_1px_2px_rgb(22_14_34/0.04)]',
  'placeholder:text-muted/60 transition-[border-color,box-shadow,background-color] duration-200',
  'hover:border-brand-200',
  'focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-400/15',
  'disabled:cursor-not-allowed disabled:bg-brand-50/40 disabled:opacity-70',
)

export const fieldError = 'border-rose-400 hover:border-rose-400 focus:border-rose-400 focus:ring-rose-400/15'
