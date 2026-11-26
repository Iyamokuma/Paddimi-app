import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'
import { FieldErrorText, FieldLabel } from './field'
import { fieldControl, fieldError } from './fieldStyles'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="space-y-1.5">
        {label && <FieldLabel htmlFor={textareaId} required={props.required}>{label}</FieldLabel>}
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={error ? true : undefined}
          className={cn(fieldControl, 'flex min-h-[132px] resize-y py-3.5 leading-relaxed', error && fieldError, className)}
          {...props}
        />
        {error && <FieldErrorText>{error}</FieldErrorText>}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
