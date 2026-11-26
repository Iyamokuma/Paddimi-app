import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Loader2, Lock, ArrowLeft, ShieldAlert, Inbox, FileUp, BellRing } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Logo } from '../../components/Logo'
import { Eyebrow } from '../../components/ui/SectionHeading'
import { isSupabaseConfigured } from '../../lib/supabase'

const highlights = [
  { icon: Inbox, text: 'Every paid request in one live queue' },
  { icon: FileUp, text: 'Upload finished documents for download' },
  { icon: BellRing, text: 'Customers notified by email and SMS' },
]

function AuroraBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
      <div className="pointer-events-none absolute -left-20 top-1/4 -z-10 h-80 w-80 animate-aurora rounded-full bg-violet-600/30 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-96 w-96 animate-aurora rounded-full bg-gold-400/20 blur-3xl"
        style={{ animationDelay: '-6s' }}
      />
    </>
  )
}

export function AdminLoginPage() {
  const { signIn, user, isAdmin, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user && isAdmin) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const result = await signIn(email, password)
    setSubmitting(false)
    if (result.error) {
      setError(result.error)
    }
  }

  // Show access denied if signed in but not admin
  if (!loading && user && !isAdmin) {
    return (
      <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-aurora p-4">
        <AuroraBackdrop />
        <div className="w-full max-w-md rounded-[2rem] bg-white p-8 text-center shadow-lift">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <p className="mt-4 font-display text-xl font-semibold text-rose-700">Access denied</p>
          <p className="mt-2 text-sm text-muted">Your account does not have admin privileges.</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600">
            <ArrowLeft className="h-4 w-4" /> Back to public site
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <div className="relative isolate hidden overflow-hidden bg-aurora p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <AuroraBackdrop />
        <Logo variant="compact" tone="light" linkToHome={false} />

        <div className="max-w-lg">
          <Eyebrow tone="dark">Backoffice</Eyebrow>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] text-balance">
            Fulfil requests, <span className="accent text-gradient-gold">beautifully fast.</span>
          </h1>
          <p className="mt-5 text-white/60">
            Review submissions, deliver finished documents and keep customers updated — all from one place.
          </p>
          <ul className="mt-10 space-y-3">
            {highlights.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-300/15 text-gold-300 ring-1 ring-gold-300/20">
                  <item.icon className="h-4 w-4" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="font-mono text-[11px] text-white/35">&copy; {new Date().getFullYear()} Paddimi Multi Concepts</p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center bg-surface px-5 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-10 flex justify-center lg:hidden">
            <Logo variant="compact" linkToHome={false} />
          </div>

          <div className="rounded-[2rem] border border-border bg-white p-7 shadow-lift sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-gold-300">
              <Lock className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-3xl font-semibold">Welcome back</h2>
            <p className="mt-1 text-sm text-muted">Sign in to the Paddimi Multi Concepts backoffice.</p>

            {!isSupabaseConfigured && (
              <div className="mt-5 rounded-2xl border border-gold-200 bg-gold-50 p-4 text-sm text-gold-800">
                <p className="font-semibold">Supabase not connected</p>
                <p className="mt-1 text-xs">
                  Create a <code className="rounded bg-gold-100 px-1">.env</code> file with{' '}
                  <code className="rounded bg-gold-100 px-1">VITE_SUPABASE_URL</code> and{' '}
                  <code className="rounded bg-gold-100 px-1">VITE_SUPABASE_ANON_KEY</code>.
                  See <code className="rounded bg-gold-100 px-1">SUPABASE_SETUP.md</code>.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <Input
                label="Email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
              <Input
                label="Password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              {error && (
                <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-200">{error}</p>
              )}
              <Button type="submit" variant="dark" size="lg" className="w-full" disabled={submitting || !isSupabaseConfigured}>
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
              </Button>
            </form>
          </div>

          <Link to="/" className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-muted hover:text-brand-500">
            <ArrowLeft className="h-4 w-4" /> Back to public site
          </Link>
        </div>
      </div>
    </div>
  )
}
