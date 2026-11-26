import { AlertCircle } from 'lucide-react'

export function FieldLabel({
  htmlFor, children, required,
}: { htmlFor?: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-[13px] font-semibold tracking-wide text-foreground/85">
      {children}
      {required && <span className="ml-0.5 text-rose-500" aria-hidden>*</span>}
    </label>
  )
}

export function FieldHint({ children }: { children: React.ReactNode }) {
  return <p className="text-xs leading-relaxed text-muted">{children}</p>
}

export function FieldErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1 text-xs font-medium text-rose-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {children}
    </p>
  )
}
