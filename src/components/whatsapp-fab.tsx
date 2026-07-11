import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl("Olá KBO Sistemas! Gostaria de mais informações sobre os serviços.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">Fale conosco</span>
    </a>
  );
}