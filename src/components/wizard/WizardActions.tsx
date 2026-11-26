import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Loader2, Lock } from 'lucide-react'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import { formatNaira } from '../../data/services'

interface WizardActionsProps {
  step: number
  lastStep: number
  canProceed: boolean
  submitting: boolean
  payDisabled: boolean
  total: number
  onBack: () => void
  onNext: () => void
  onPay: () => void
  /** Label for the Continue button while it is disabled (e.g. "Select a type"). */
  disabledHint?: string
}

/**
 * Back / Continue / Pay controls. Inline at the bottom of the wizard card on
 * desktop; a fixed bottom bar (with the running total) on mobile.
 */
export function WizardActions({
  step, lastStep, canProceed, submitting, payDisabled, total, onBack, onNext, onPay, disabledHint,
}: WizardActionsProps) {
  // Lift the floating WhatsApp button above the mobile bar while it is shown.
  useEffect(() => {
    document.body.dataset.stickyCta = 'true'
    return () => {
      delete document.body.dataset.stickyCta
    }
  }, [])

  const isLast = step === lastStep

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/90 px-4 pt-3 backdrop-blur-xl',
        'pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-16px_rgb(22_14_34/0.25)]',
        'lg:static lg:z-auto lg:mt-10 lg:border-t lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-6 lg:shadow-none lg:backdrop-blur-none',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <Button
          variant="ghost"
          onClick={onBack}
          disabled={step === 1}
          aria-label="Previous step"
          className={cn('px-3 sm:px-5', step === 1 && 'invisible')}
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <div className="min-w-0 flex-1 lg:hidden">
          {total > 0 && (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Total</p>
              <p className="font-display text-lg font-bold leading-none">{formatNaira(total)}</p>
            </>
          )}
        </div>
        <div className="hidden flex-1 lg:block" />

        {isLast ? (
          <Button variant="electric" size="lg" onClick={onPay} disabled={payDisabled} className="shine-auto">
            {submitting ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</>
            ) : (
              <><Lock className="h-4 w-4" /> Pay {formatNaira(total)}</>
            )}
          </Button>
        ) : (
          <Button size="lg" onClick={onNext} disabled={!canProceed}>
            {!canProceed && disabledHint ? disabledHint : 'Continue'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </Button>
        )}
      </div>
    </div>
  )
}
