import { MessageCircle, Music2 } from "lucide-react";

export function CtaFinal() {
  return (
    <section id="contato" className="py-24 md:py-32 bg-gradient-hero text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[40rem] h-[40rem] rounded-full bg-primary blur-3xl animate-float-slow" />
      </div>
      <div className="container relative mx-auto px-6 text-center">
        <Music2 className="w-12 h-12 mx-auto mb-6 text-primary-glow" />
        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-3xl mx-auto">
          Agende sua <span className="text-gradient-primary">aula experimental gratuita</span>
        </h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Descubra o prazer de aprender música em uma escola que transforma talentos em experiências inesquecíveis.
        </p>
        <a
          href="https://wa.me/5569993906598?text=Olá!%20Quero%20agendar%20uma%20aula%20experimental%20gratuita."
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-primary text-primary-foreground text-lg font-bold shadow-elegant hover:scale-105 transition-smooth"
        >
          <MessageCircle className="w-6 h-6" />
          Falar no WhatsApp agora
        </a>
        <p className="mt-6 text-sm text-white/60">Sem compromisso · Resposta rápida</p>
      </div>
    </section>
  );
}