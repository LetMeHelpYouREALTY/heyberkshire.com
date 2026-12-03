import Link from "next/link";
import { Phone, Mail, Calendar } from "lucide-react";
import { ctaPhone } from "@/lib/contact";

type CtaActionsProps = {
  variant?: "onDark" | "onLight";
  bookLabel?: string;
  align?: "center" | "start";
};

export default function CtaActions({
  variant = "onDark",
  bookLabel = "Book a Showing",
  align = "center",
}: CtaActionsProps) {
  const isDark = variant === "onDark";
  const callClass = isDark
    ? "bg-gold-400 text-blue-950 hover:bg-gold-300 focus-visible:ring-gold-300 focus-visible:ring-offset-blue-900"
    : "bg-blue-800 text-white hover:bg-blue-700 focus-visible:ring-gold-500 focus-visible:ring-offset-white";
  const messageClass = isDark
    ? "border border-white/40 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-blue-900"
    : "border border-blue-800/30 text-blue-900 hover:bg-gold-50 focus-visible:ring-gold-500 focus-visible:ring-offset-white";
  const bookClass = isDark
    ? "border border-gold-400 text-gold-300 hover:bg-gold-400/10 focus-visible:ring-gold-300 focus-visible:ring-offset-blue-900"
    : "border border-gold-500 text-gold-700 hover:bg-gold-50 focus-visible:ring-gold-500 focus-visible:ring-offset-white";

  return (
    <div>
      <div
        className={`flex flex-col sm:flex-row gap-4 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <a
          href={ctaPhone.href}
          className={`inline-flex items-center justify-center px-7 py-3.5 rounded-none font-semibold text-sm uppercase tracking-wider min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${callClass}`}
        >
          <Phone className="h-5 w-5 mr-2" aria-hidden="true" />
          Call Dr. Jan
        </a>
        <Link
          href="/contact"
          className={`inline-flex items-center justify-center px-7 py-3.5 rounded-none font-semibold text-sm uppercase tracking-wider min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${messageClass}`}
        >
          <Mail className="h-5 w-5 mr-2" aria-hidden="true" />
          Send a Message
        </Link>
        <Link
          href="/contact#schedule"
          className={`inline-flex items-center justify-center px-7 py-3.5 rounded-none font-semibold text-sm uppercase tracking-wider min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${bookClass}`}
        >
          <Calendar className="h-5 w-5 mr-2" aria-hidden="true" />
          {bookLabel}
        </Link>
      </div>
    </div>
  );
}
