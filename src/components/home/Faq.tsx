import { Plus, MessageCircle, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { buttonClasses } from '../ui/buttonStyles'
import { getWhatsAppLink, WHATSAPP_DISPLAY } from '../../config/contact'
import {
  AFFIDAVIT_TURNAROUND, NEWSPAPER_TURNAROUND, CODE_VALIDITY, COVERED_STATES,
  AFFIDAVIT_STATE_PRICES, newspaperServices, formatNaira,
} from '../../data/services'
import { NEWSPAPER_OPTIONS } from '../../data/newspaperFields'

const listFormat = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const statePrices = listFormat(
  COVERED_STATES.map((state) => `${state} ${formatNaira(AFFIDAVIT_STATE_PRICES[state] ?? 0)}`),
)

const newspaperPrices = [...new Set(newspaperServices.map((s) => s.price))]
const newspaperPriceText = newspaperPrices.length === 1
  ? `Every publication type costs ${formatNaira(newspaperPrices[0])}.`
  : `Publications range from ${formatNaira(Math.min(...newspaperPrices))} to ${formatNaira(Math.max(...newspaperPrices))}.`

const faqs = [
  {
    q: 'Do I need to create an account?',
    a: 'No. Just enter your email address — that’s where your redemption code is sent. Add a phone number too if you’d like SMS updates.',
  },
  {
    q: 'How quickly will my document be ready?',
    a: `Affidavits are typically ready within ${AFFIDAVIT_TURNAROUND} of payment. Newspaper publications take about ${NEWSPAPER_TURNAROUND}, or follow the newspaper’s own schedule — The Guardian, for example, publishes name-change notices only on Wednesdays and Saturdays.`,
  },
  {
    q: 'Which states do you cover, and what does it cost?',
    a: `Affidavits are currently available for ${listFormat(COVERED_STATES)} State, with more states added over time. Prices: ${statePrices}.`,
  },
  {
    q: 'How do I receive my document?',
    a: 'Everything is delivered electronically. After payment we email your 4-character redemption code (and SMS it if you added a phone number). When your document is ready, enter the code in the Download section of this site.',
  },
  {
    q: 'How long does my redemption code work?',
    a: `Your code stays valid for ${CODE_VALIDITY}, and you can download your document as many times as you need during that period.`,
  },
  {
    q: 'How can I pay?',
    a: 'At checkout you can pay by debit or credit card, bank transfer, or USSD through our secure payment partners.',
  },
  {
    q: 'Which newspapers do you publish in?',
    a: `Currently ${listFormat(NEWSPAPER_OPTIONS.map((o) => o.label))}. ${newspaperPriceText}`,
  },
  {
    q: 'My affidavit type isn’t listed — what now?',
    a: 'Choose “Customized Affidavit”: give it a title, add the details you need and describe what it should state. Or message us on WhatsApp and we’ll point you the right way.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Questions"
              title={<>Good questions, <span className="accent text-gradient-brand">quick answers.</span></>}
              description="Everything people usually ask before their first request."
            />
            <div className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-glow-green">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">Still unsure?</p>
                  <p className="font-mono text-xs text-muted">{WHATSAPP_DISPLAY}</p>
                </div>
              </div>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'whatsapp', size: 'md', className: 'mt-5 w-full' })}
              >
                Ask us on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 50}>
              <details
                className="group rounded-3xl border border-border bg-white px-6 py-5 transition-[box-shadow,border-color] duration-300 open:border-brand-200 open:shadow-lift [&_summary::-webkit-details-marker]:hidden"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl">
                  <span className="font-display text-lg font-semibold leading-snug">{item.q}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 transition-all duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-electric-300">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
