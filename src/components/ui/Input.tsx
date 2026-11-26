import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'
import { FieldErrorText, FieldHint, FieldLabel } from './field'
import { fieldControl, fieldError } from './fieldStyles'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="space-y-1.5">
        {label && <FieldLabel htmlFor={inputId} required={props.required}>{label}</FieldLabel>}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          className={cn(fieldControl, 'flex h-12', error && fieldError, className)}
          {...props}
        />
        {hint && !error && <FieldHint>{hint}</FieldHint>}
        {error && <FieldErrorText>{error}</FieldErrorText>}
      </div>
    )
  },
)

Input.displayName = 'Input'
