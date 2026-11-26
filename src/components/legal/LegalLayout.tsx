import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CalendarClock, List } from 'lucide-react'
import { PageHeader } from '../layout/PageHeader'
import { cn } from '../../lib/utils'

const slugify = (text: string) =>
  text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/** One numbered section of a legal document ("1. Introduction"). */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  const match = title.match(/^(\d+)\.\s*(.+)$/)
  const number = match?.[1]
  const label = match?.[2] ?? title

  return (
    <section id={slugify(title)} data-toc={title} className="scroll-mt-28">
      <h2 className="flex items-baseline gap-3 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
        {number && (
          <span className="shrink-0 font-mono text-sm font-semibold text-electric-600">{number.padStart(2, '0')}</span>
        )}
        <span>{label}</span>
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-muted [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  )
}

interface LegalLayoutProps {
  eyebrow: string
  title: string
  accent?: string
  description: string
  icon: ReactNode
  lastUpdated: string
  /** The other legal page, linked at the bottom. */
  related: { to: string; label: string }
  children: ReactNode
}

export function LegalLayout({
  eyebrow, title, accent, description, icon, lastUpdated, related, children,
}: LegalLayoutProps) {
  const articleRef = useRef<HTMLElement>(null)
  const [toc, setToc] = useState<{ id: string; title: string }[]>([])
  const [activeId, setActiveId] = useState('')

  // Build the table of contents from the rendered sections, then track
  // which one is currently being read.
  useEffect(() => {
    const sections = Array.from(articleRef.current?.querySelectorAll<HTMLElement>('section[data-toc]') ?? [])
    setToc(sections.map((s) => ({ id: s.id, title: s.dataset.toc ?? '' })))
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHeader eyebrow={eyebrow} icon={icon} title={title} accent={accent} description={description} />

      <div className="relative mx-auto -mt-16 max-w-6xl px-4 pb-24 sm:-mt-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="sticky top-28 hidden self-start lg:block">
            <nav aria-label="On this page" className="max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl border border-border bg-white p-5 shadow-soft">
              <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-electric-600">
                <List className="h-3.5 w-3.5" />
                On this page
              </p>
              <ol className="mt-4 space-y-0.5">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={cn(
                        'block rounded-xl px-3 py-2 text-[13px] leading-snug transition-colors',
                        activeId === item.id
                          ? 'bg-ink font-semibold text-white'
                          : 'text-muted hover:bg-brand-50 hover:text-brand-600',
                      )}
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article ref={articleRef} className="rounded-[2rem] border border-border bg-white p-6 shadow-lift sm:p-10 lg:p-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-electric-50 px-3.5 py-1.5 text-xs font-semibold text-electric-700 ring-1 ring-electric-200">
              <CalendarClock className="h-3.5 w-3.5" />
              Last updated: {lastUpdated}
            </p>

            <div className="mt-10 space-y-12">{children}</div>

            <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600">
                <ArrowLeft className="h-4 w-4" /> Back to home
              </Link>
              <Link to={related.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand-500">
                Read our {related.label} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}
