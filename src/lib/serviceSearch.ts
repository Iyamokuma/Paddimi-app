import type { ServiceItem } from '../types'
import { affidavitServices, newspaperServices } from '../data/services'

export const allServices: ServiceItem[] = [...affidavitServices, ...newspaperServices]

/** Everyday words people type → words that appear in our service names/descriptions. */
const SYNONYMS: Record<string, string[]> = {
  lost: ['loss'],
  lose: ['loss'],
  missing: ['loss'],
  stolen: ['loss'],
  phone: ['sim'],
  line: ['sim'],
  number: ['sim', 'plate', 'engine'],
  birth: ['date of birth', 'age'],
  birthday: ['date of birth'],
  dob: ['date of birth'],
  age: ['age'],
  old: ['age'],
  married: ['marriage'],
  wife: ['marriage'],
  husband: ['marriage'],
  wedding: ['marriage', 'congratulatory'],
  car: ['vehicle', 'plate', 'engine'],
  vehicle: ['vehicle'],
  spelling: ['correction', 'spelling'],
  wrong: ['correction', 'wrong'],
  mistake: ['correction'],
  fix: ['correction'],
  order: ['rearrangement'],
  swap: ['rearrangement'],
  died: ['death'],
  dead: ['death'],
  late: ['death'],
  sign: ['signature'],
  documents: ['documents'],
  certificate: ['documents', 'loss'],
  id: ['documents', 'loss'],
  card: ['documents', 'sim'],
  newspaper: ['publication', 'announcement', 'congratulatory'],
  publish: ['publication', 'announcement', 'congratulatory'],
  notice: ['publication', 'announcement'],
  announce: ['announcement'],
  congratulations: ['congratulatory'],
  congrats: ['congratulatory'],
  custom: ['customized', 'any other'],
  other: ['customized', 'any other'],
}

const STOP_WORDS = new Set([
  'i', 'a', 'an', 'the', 'my', 'me', 'for', 'of', 'to', 'and', 'in', 'on', 'with', 'need',
  'want', 'get', 'please', 'affidavit', 'affidavits', 'do', 'is', 'it', 'am', 'have', 'has',
])

/**
 * Scores each service against a free-text query. Name matches count double,
 * synonyms widen everyday phrasing ("lost my phone" → Loss of SIM).
 */
export function searchServices(query: string, pool: ServiceItem[] = allServices): ServiceItem[] {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
  if (tokens.length === 0) return []

  const scored = pool.map((service) => {
    const name = service.name.toLowerCase()
    const description = service.description.toLowerCase()
    let score = 0
    for (const token of tokens) {
      const variants = [token, ...(SYNONYMS[token] ?? [])]
      if (variants.some((v) => name.includes(v))) score += 2
      else if (variants.some((v) => description.includes(v))) score += 1
    }
    return { service, score }
  })

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.service)
}
