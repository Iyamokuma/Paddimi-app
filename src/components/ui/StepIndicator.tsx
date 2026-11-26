import { Check } from 'lucide-react'
import { cn } from '../../lib/utils'

interface Step {
  id: number
  label: string
}

interface StepIndicatorProps {
  steps: Step[]
  currentStep: number
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  const current = steps.find((s) => s.id === currentStep)

  return (
    <div className="w-full">
      {/* Mobile: segmented progress bar */}
      <div className="sm:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-600">
            Step {currentStep} / {steps.length}
          </span>
          <span className="truncate font-display text-sm font-semibold">{current?.label}</span>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {steps.map((step) => (
            <span
              key={step.id}
              className={cn(
                'h-1.5 flex-1 rounded-full transition-colors duration-500',
                step.id < currentStep && 'bg-green-300',
                step.id === currentStep && 'bg-gradient-to-r from-electric-400 to-electric-600',
                step.id > currentStep && 'bg-brand-100',
              )}
            />
          ))}
        </div>
      </div>

      {/* Desktop: connected nodes */}
      <ol
        className="hidden sm:grid"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id
          const isCurrent = currentStep === step.id
          const reached = currentStep >= step.id

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? 'step' : undefined}
              className="relative flex flex-col items-center text-center"
            >
              {index > 0 && (
                <span aria-hidden className="absolute right-1/2 top-[18px] h-0.5 w-full -translate-y-1/2 overflow-hidden rounded-full bg-brand-100">
                  <span
                    className="block h-full bg-gradient-to-r from-green-300 to-brand-400 transition-[width] duration-700 ease-spring"
                    style={{ width: reached ? '100%' : '0%' }}
                  />
                </span>
              )}
              <span
                className={cn(
                  'relative z-10 flex h-9 w-9 items-center justify-center rounded-full font-mono text-sm font-bold transition-all duration-500 ease-spring',
                  isCompleted && 'bg-green-400 text-white shadow-[0_6px_16px_-6px_rgb(61_148_112/0.8)]',
                  isCurrent && 'scale-110 bg-ink text-electric-300 ring-4 ring-brand-400/20',
                  !reached && 'border-2 border-border bg-white text-muted',
                )}
              >
                {isCompleted ? <Check className="h-4 w-4" strokeWidth={3} /> : step.id}
              </span>
              <span
                className={cn(
                  'mt-2.5 px-1 text-xs font-semibold leading-tight',
                  isCurrent ? 'text-foreground' : 'text-muted',
                )}
              >
                {step.label}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
