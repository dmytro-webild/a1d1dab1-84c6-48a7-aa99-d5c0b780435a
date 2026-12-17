import { Phone, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href="https://wa.me/919533113030"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
        className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-white shadow-md transition-all hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]"
      >
        <MessageCircle className="size-4 shrink-0 fill-current" />
        <span>WhatsApp</span>
      </a>
      <a
        href="tel:+919533113030"
        aria-label="Call Us"
        className="flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-accent-foreground shadow-md transition-all hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]"
      >
        <Phone className="size-4 shrink-0 fill-current" />
        <span>Call Now</span>
      </a>
    </div>
  );
}

