import { FaWhatsapp } from "react-icons/fa";
export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5569993906598?text=Olá!%20Quero%20agendar%20uma%20aula%20experimental."
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-600 hover:bg-grenn-700 text-primary-foreground flex items-center justify-center shadow-elegant hover:scale-110 transition-smooth animate-pulse-ring"
    >
      <FaWhatsapp className="w-6 h-6" />
    </a>
  );
}