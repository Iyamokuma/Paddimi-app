import { MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '../config/contact'

/** Floating "Chat on WhatsApp" button shown on every public page. */
export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paddimi on WhatsApp"
      className="wa-fab group fixed bottom-5 right-5 z-40 inline-flex animate-pulse-ring items-center gap-2 rounded-full bg-[#25D366] p-4 font-semibold text-white shadow-glow-green transition-[transform,bottom,background-color] duration-300 ease-spring hover:-translate-y-1 hover:bg-[#1EBE5A] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] sm:py-3.5 sm:pl-4 sm:pr-5 print:hidden"
    >
      <MessageCircle className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}
