import { useCallback, useId, useState } from 'react'
import { UploadCloud, X, FileText, Image, CheckCircle2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { FieldLabel } from './field'

interface SingleFileUploadProps {
  label: string
  files: File[]
  onChange: (files: File[]) => void
  accept?: string
  required?: boolean
  hint?: string
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return Image
  return FileText
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function SingleFileUpload({
  label, files, onChange, accept = '.pdf,.jpg,.jpeg,.png', required, hint,
}: SingleFileUploadProps) {
  const [dragOver, setDragOver] = useState(false)
  const inputId = useId()

  const handleFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming?.[0]) return
      onChange([incoming[0]])
    },
    [onChange],
  )

  const file = files[0]
  const Icon = file ? getFileIcon(file.type) : FileText

  return (
    <div className="space-y-2">
      <FieldLabel htmlFor={inputId} required={required}>{label}</FieldLabel>

      {!file ? (
        <label
          htmlFor={inputId}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
          className={cn(
            'group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-7 text-center transition-all duration-300',
            dragOver
              ? 'scale-[1.01] border-brand-400 bg-brand-50'
              : 'border-brand-200 bg-brand-50/30 hover:border-brand-400 hover:bg-brand-50/70',
          )}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-500 shadow-soft ring-1 ring-brand-100 transition-transform duration-300 ease-spring group-hover:-translate-y-1">
            <UploadCloud className="h-5 w-5" />
          </span>
          <span className="mt-3 text-sm font-semibold text-foreground">
            Drop a file here or <span className="text-brand-500 underline decoration-brand-200 underline-offset-4">browse</span>
          </span>
          {hint && <span className="mt-1 text-xs text-muted">{hint}</span>}
          <input id={inputId} type="file" className="sr-only" accept={accept} onChange={(e) => handleFiles(e.target.files)} />
        </label>
      ) : (
        <div className="flex animate-pop items-center gap-3 rounded-2xl border border-green-200 bg-green-50/60 px-4 py-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-500 shadow-soft">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{file.name}</p>
            <p className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Ready · {formatFileSize(file.size)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange([])}
            aria-label={`Remove ${file.name}`}
            className="rounded-full p-2 text-muted transition hover:bg-rose-50 hover:text-rose-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
