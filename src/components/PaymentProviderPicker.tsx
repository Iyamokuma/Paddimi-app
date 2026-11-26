import { Loader2, CreditCard, Check, AlertTriangle } from 'lucide-react'
import { cn } from '../lib/utils'
import type { PaymentProvider, PaymentProviderOption } from '../lib/paymentProviders'

interface PaymentProviderPickerProps {
  options: PaymentProviderOption[]
  value: PaymentProvider | null
  onChange: (provider: PaymentProvider) => void
  loading?: boolean
}

export function PaymentProviderPicker({ options, value, onChange, loading }: PaymentProviderPickerProps) {
  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-3xl border border-border bg-white p-5 text-sm text-muted">
        <Loader2 className="h-4 w-4 animate-spin text-brand-500" /> Checking available payment methods…
      </div>
    )
  }

  if (options.length === 0) {
    return (
      <div className="flex items-start gap-3 rounded-3xl border border-gold-200 bg-gold-50 p-5 text-sm text-gold-800">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
        Payment is not configured yet. Add Flutterwave or Paystack public keys to enable checkout.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <p className="font-display text-base font-semibold text-foreground">
        {options.length === 1 ? 'Payment method' : 'Choose payment method'}
      </p>
      <div role="radiogroup" aria-label="Payment method" className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const selected = options.length === 1 || value === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.id)}
              className={cn(
                'flex items-center gap-4 rounded-3xl border-2 p-4 text-left transition-all duration-300 ease-spring',
                'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-300/50',
                selected
                  ? 'border-brand-400 bg-brand-50/70 shadow-glow-brand'
                  : 'border-border bg-white hover:-translate-y-0.5 hover:border-brand-200',
              )}
            >
              <span
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors',
                  selected ? 'bg-ink text-electric-300' : 'bg-brand-50 text-brand-500',
                )}
              >
                <CreditCard className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-foreground">{option.label}</span>
                <span className="mt-0.5 block text-xs text-muted">{option.description}</span>
              </span>
              <span
                aria-hidden
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                  selected ? 'border-brand-500 bg-brand-500 text-white' : 'border-border text-transparent',
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
