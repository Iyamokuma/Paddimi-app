import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, Loader2, RefreshCw, Upload, CheckCircle2, Sun, ScanFace } from 'lucide-react'
import { Button } from './Button'
import { cn } from '../../lib/utils'
import { compressImageFile, formatPhotoSize } from '../../lib/imageCompression'

type PhotoMode = 'upload' | 'camera'

interface PhotoInputProps {
  label: string
  files: File[]
  onChange: (files: File[]) => void
  accept?: string
  required?: boolean
  hint?: string
}

export function PhotoInput({
  label, files, onChange, accept = '.jpg,.jpeg,.png', required, hint,
}: PhotoInputProps) {
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const previewUrlRef = useRef<string | null>(null)
  const [mode, setMode] = useState<PhotoMode>('camera')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const setFile = useCallback((file: File | null) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
    if (file) {
      const url = URL.createObjectURL(file)
      previewUrlRef.current = url
      setPreviewUrl(url)
      onChange([file])
    } else {
      setPreviewUrl(null)
      onChange([])
    }
  }, [onChange])

  useEffect(() => () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
    }
  }, [])

  const handlePhoto = async (incoming: FileList | null, input?: HTMLInputElement | null) => {
    if (!incoming?.[0]) return

    setProcessing(true)
    setError('')
    try {
      const file = await compressImageFile(incoming[0])
      setFile(file)
    } catch {
      setError('Could not process that image. Try again with a JPG or PNG photo.')
    } finally {
      setProcessing(false)
      if (input) input.value = ''
    }
  }

  const openPhoneCamera = () => {
    setError('')
    cameraInputRef.current?.click()
  }

  const clearPhoto = () => {
    setFile(null)
    setError('')
  }

  const hasPhoto = files.length > 0
  const photoSizeLabel = hasPhoto ? formatPhotoSize(files[0].size) : null
  const defaultHint = 'Take a photo with your phone camera — it will be resized automatically for upload'

  return (
    <div className="space-y-3">
      <input
        ref={cameraInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        capture="user"
        onChange={(e) => handlePhoto(e.target.files, e.target)}
      />

      <div>
        <p className="text-[13px] font-semibold tracking-wide text-foreground/85">
          {label}
          {required && <span className="ml-0.5 text-rose-500" aria-hidden>*</span>}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">{hint ?? defaultHint}</p>
      </div>

      {!hasPhoto && (
        <div className="flex rounded-full border border-border bg-surface p-1" role="tablist" aria-label="Photo source">
          {([
            { id: 'camera' as const, label: 'Take photo', icon: Camera },
            { id: 'upload' as const, label: 'Upload photo', icon: Upload },
          ]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => { setMode(tab.id); setError('') }}
              disabled={processing}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold transition-all duration-300',
                mode === tab.id
                  ? 'bg-ink text-white shadow-[0_6px_16px_-8px_rgb(13_7_22/0.7)]'
                  : 'text-muted hover:text-foreground',
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="rounded-2xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 ring-1 ring-rose-200">{error}</p>
      )}

      {processing && (
        <div className="flex items-center gap-2 rounded-2xl bg-brand-50 px-4 py-3 text-xs font-medium text-brand-600">
          <Loader2 className="h-4 w-4 animate-spin" />
          Optimizing photo for upload…
        </div>
      )}

      {!hasPhoto && mode === 'camera' && (
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-brand-200 bg-gradient-to-b from-brand-50/60 to-white p-6 text-center">
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-500 shadow-soft ring-1 ring-brand-100">
            <ScanFace className="h-7 w-7" />
            <span className="absolute inset-0 animate-ping rounded-full ring-2 ring-brand-300/40" />
          </span>
          <p className="mt-4 font-display text-base font-semibold text-foreground">Take a photo with your phone</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <Sun className="h-3.5 w-3.5 text-electric-500" />
            Use the front camera in good lighting
          </p>
          <Button type="button" size="md" className="mt-5" onClick={openPhoneCamera} disabled={processing}>
            <Camera className="h-4 w-4" />
            Open camera
          </Button>
        </div>
      )}

      {!hasPhoto && mode === 'upload' && (
        <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-200 bg-brand-50/30 p-6 text-center transition-colors hover:border-brand-400 hover:bg-brand-50/70">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-500 shadow-soft ring-1 ring-brand-100 transition-transform duration-300 ease-spring group-hover:-translate-y-1">
            <Upload className="h-6 w-6" />
          </span>
          <p className="mt-4 font-display text-base font-semibold text-foreground">Upload from your gallery</p>
          <p className="mt-1 text-xs text-muted">Choose an existing photo from your device</p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-400 to-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(59_30_84/0.8)]">
            <Upload className="h-4 w-4" />
            Browse files
          </span>
          <input
            type="file"
            className="sr-only"
            accept={accept}
            disabled={processing}
            onChange={(e) => handlePhoto(e.target.files, e.target)}
          />
        </label>
      )}

      {hasPhoto && previewUrl && (
        <div className="animate-pop overflow-hidden rounded-3xl border border-green-200 bg-green-50/40">
          <div className="relative">
            <img src={previewUrl} alt={label} className="aspect-[4/3] w-full object-cover" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-green-600 shadow-soft backdrop-blur">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Looks good
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 p-3">
            <p className="text-xs font-semibold text-green-700">
              Photo ready{photoSizeLabel ? ` · ${photoSizeLabel}` : ''}
            </p>
            <Button type="button" variant="outline" size="sm" onClick={clearPhoto} disabled={processing}>
              <RefreshCw className="h-3.5 w-3.5" />
              Change photo
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
