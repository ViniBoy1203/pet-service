import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-primary-500 py-3.5 pl-3.5 pr-3.5 text-white shadow-soft transition-all duration-300 hover:bg-primary-600 hover:pr-5 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-xs group-focus-visible:max-w-xs">
        Falar no WhatsApp
      </span>
    </a>
  );
}
