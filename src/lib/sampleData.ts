// DEMO BRANCH ONLY — never merge into main.
// Serves a fixed set of sample requests so the backoffice can be shown without
// touching the real database. Supabase is switched off entirely in this build.
import type { Database, ServiceRequestRow } from './database.types'
import { affidavitServices, newspaperServices, AFFIDAVIT_STATE_PRICES } from '../data/services'

type TimelineRow = Database['public']['Tables']['request_timeline']['Row']

export const SAMPLE_MODE = true
const TOTAL = 5434

// Seeded PRNG so the sample is identical on every load.
let seed = 20261126
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
const pick = <T,>(list: readonly T[]) => list[Math.floor(rand() * list.length)]
const weighted = <T,>(items: [T, number][]) => {
  const total = items.reduce((s, [, w]) => s + w, 0)
  let r = rand() * total
  for (const [item, w] of items) {
    if ((r -= w) <= 0) return item
  }
  return items[items.length - 1][0]
}

const FIRST = ['Chiamaka', 'Emeka', 'Ngozi', 'Tunde', 'Adaeze', 'Ifeanyi', 'Blessing', 'Chinedu', 'Amaka', 'Obinna', 'Funke', 'Uche', 'Kelechi', 'Ebere', 'Ada', 'Nnamdi', 'Precious', 'Godwin', 'Ijeoma', 'Somto', 'Tobenna', 'Oluchi', 'Ikenna', 'Nkechi', 'Chidi', 'Ruth', 'Daniel', 'Grace', 'Victor', 'Esther']
const LAST = ['Okafor', 'Eze', 'Obi', 'Nwosu', 'Okeke', 'Ibe', 'Uzor', 'Amadi', 'Nwachukwu', 'Ogbu', 'Chukwu', 'Onyeka', 'Ani', 'Okoro', 'Udeh', 'Ekwueme', 'Nnaji', 'Opara', 'Agu', 'Iwu']
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'.split('')

let cache: ServiceRequestRow[] | null = null

export function getSampleRows(): ServiceRequestRow[] {
  if (cache) return cache
  seed = 20261126
  const now = Date.now()
  const DAY = 86_400_000
  const rows: ServiceRequestRow[] = []

  for (let i = 0; i < TOTAL; i++) {
    // Growth curve: more requests in recent months.
    const ageDays = Math.pow(rand(), 1.6) * 300
    let submitted = now - ageDays * DAY - rand() * 3_600_000
    const isNewspaper = rand() < 0.17
    const service = isNewspaper ? pick(newspaperServices) : pick(affidavitServices)
    const state = weighted<string>([['Rivers', 0.55], ['Abia', 0.25], ['Enugu', 0.2]])
    const amount = isNewspaper ? 7000 : AFFIDAVIT_STATE_PRICES[state]

    let status: ServiceRequestRow['status'] = isNewspaper ? 'published' : 'approved'
    let ready = true
    if (i < 6) {
      submitted = now - (i + 1) * 95_000
      status = 'submitted'
      ready = false
    } else if (i < 14) {
      submitted = now - (i - 4) * 70_000
      status = 'processing'
      ready = false
    }

    const first = pick(FIRST)
    const last = pick(LAST)
    const code = Array.from({ length: 4 }, () => pick(CODE_CHARS)).join('')
    const iso = new Date(submitted).toISOString()

    rows.push({
      id: `sample-${i}`,
      redemption_code: code,
      category: isNewspaper ? 'newspaper' : 'affidavit',
      service_id: service.id,
      service_name: service.name,
      status,
      contact_phone: `080${String(10000000 + Math.floor(rand() * 89999999))}`,
      contact_email: `${first}.${last}`.toLowerCase() + '@example.com',
      referral_code: null,
      form_data: { firstName: first, lastName: last, coveredState: state },
      payment_method: rand() < 0.7 ? 'paystack' : 'flutterwave',
      amount_paid: amount,
      payment_reference: `SAMPLE-${i}`,
      payment_status: 'paid',
      paid_at: new Date(submitted + 40_000).toISOString(),
      document_url: null,
      download_available: ready,
      expires_at: new Date(submitted + 365 * DAY).toISOString(),
      submitted_at: iso,
      estimated_ready_at: null,
      ready_at: ready ? new Date(submitted + 14 * 60_000).toISOString() : null,
      created_at: iso,
      updated_at: iso,
    })
  }

  rows.sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime())
  cache = rows
  return rows
}

export function getSampleTimeline(requestId: string): TimelineRow[] {
  const row = getSampleRows().find((r) => r.id === requestId)
  if (!row) return []
  const t = new Date(row.submitted_at).getTime()
  const done = row.download_available
  const steps: [string, string, number, boolean][] = [
    ['submitted', 'Request submitted', 0, true],
    ['paid', 'Payment confirmed', 40_000, true],
    ['processing', 'Processing started', 3 * 60_000, row.status !== 'submitted'],
    [row.category === 'newspaper' ? 'published' : 'approved', 'Document ready for download', 14 * 60_000, done],
  ]
  return steps.map(([status, label, offset, completed], i) => ({
    id: `${requestId}-t${i}`,
    request_id: requestId,
    status,
    label,
    event_date: new Date(t + offset).toISOString(),
    completed,
    created_at: new Date(t + offset).toISOString(),
  }))
}
