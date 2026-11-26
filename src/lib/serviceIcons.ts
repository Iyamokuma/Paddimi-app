import {
  UserPen, PenLine, Calendar, Heart, Flower2, Smartphone, Car, Cog,
  ArrowLeftRight, BadgeCheck, CalendarDays, FileText, UserMinus, FilePen,
  Newspaper, AlertCircle, Megaphone, PartyPopper,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** Maps the `icon` string on a ServiceItem to its Lucide component. */
const SERVICE_ICONS: Record<string, LucideIcon> = {
  UserPen, PenLine, Calendar, Heart, Flower2, Smartphone, Car, Cog,
  ArrowLeftRight, BadgeCheck, CalendarDays, FileText, UserMinus, FilePen,
  Newspaper, AlertCircle, Megaphone, PartyPopper,
}

export function getServiceIcon(name: string, fallback: LucideIcon = FileText): LucideIcon {
  return SERVICE_ICONS[name] ?? fallback
}

/** "Affidavit of Change of Name" → { prefix: "Affidavit of", title: "Change of Name" } */
export function splitAffidavitName(name: string): { prefix: string | null; title: string } {
  const match = name.match(/^(Affidavit (?:of|for))\s+(.+)$/)
  return match ? { prefix: match[1], title: match[2] } : { prefix: null, title: name }
}
