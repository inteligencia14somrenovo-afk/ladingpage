import { Gift, Heart, Home, Award, Mic2, Users, Sparkles, Building } from "lucide-react";

const items = [
  { icon: Gift, title: "Aula Experimental Gratuita" },
  { icon: Heart, title: "Acolhimento Real" },
  { icon: Home, title: "Ambiente Familiar" },
  { icon: Award, title: "Certificados" },
  { icon: Mic2, title: "Recitais" },
  { icon: Users, title: "Para Todas as Idades" },
  { icon: Sparkles, title: "Metodologia Personalizada" },
  { icon: Building, title: "Estrutura Completa" },
];

export function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-gradient-dark text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
      </div>
      <div className="container mx-auto px-6 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary-glow mb-4">Por que Som Renovo</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Diferenciais que <span className="text-gradient-primary">fazem a diferença</span>
          </h2>
          <p className="text-lg text-white/70">
            Tudo o que você precisa para uma experiência musical completa, do primeiro acorde ao primeiro recital.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((i) => (
            <div
              key={i.title}
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 hover:-translate-y-1 transition-smooth text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth shadow-elegant">
                <i.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="font-semibold">{i.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}