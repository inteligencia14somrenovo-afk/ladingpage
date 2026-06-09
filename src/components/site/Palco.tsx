import stage from "@/assets/stage-recital.jpg";
import { Mic2, Heart, Sparkles, Star } from "lucide-react";

const pillars = [
  { icon: Mic2, title: "Recitais reais", desc: "Palco preparado, plateia presente. Cada aluno vive a emoção de se apresentar." },
  { icon: Heart, title: "Confiança que floresce", desc: "Cada apresentação é um passo a mais na construção da autoestima." },
  { icon: Sparkles, title: "Memórias para a vida", desc: "Momentos que ficam guardados na alma da família para sempre." },
];

export function Palco() {
  return (
    <section id="palco" className="relative">
      {/* Parallax stage hero */}
      <div
        className="relative h-[70vh] min-h-[460px] bg-parallax flex items-center"
        style={{ backgroundImage: `url(${stage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/85" />
        <div className="container relative mx-auto px-6 text-center text-white">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs uppercase tracking-[0.2em] mb-6">
            <Star className="w-4 h-4 text-primary-glow" />
            Experiência no Palco
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.05] max-w-4xl mx-auto">
            Do primeiro acorde ao <span className="text-gradient-primary">primeiro aplauso</span>
          </h2>
          <p className="reveal reveal-delay-2 text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            Recitais, apresentações e experiências artísticas que transformam o aprendizado em momentos inesquecíveis.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
  <div className="rounded-3xl border border-border bg-card shadow-card p-8 md:p-12">
    <div className="text-center mb-8">
      <h3 className="text-3xl font-bold">
        Horário de Funcionamento
      </h3>

      <p className="text-muted-foreground mt-2">
        Estamos prontos para receber você e sua família.
      </p>
    </div>

    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-border pb-4">
        <span className="font-semibold">
          Segunda a Quinta
        </span>

        <span>
          08h às 12h • 14h às 20h
        </span>
      </div>

      <div className="flex justify-between items-center border-b border-border pb-4">
        <span className="font-semibold">
          Sexta-feira
        </span>

        <span>
          14h às 20h
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="font-semibold">
          Sábado
        </span>

        <span>
          08h às 12h
        </span>
      </div>
    </div>
  </div>
</div>

      {/* Pillars */}
      <div className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 md:gap-14">
            {pillars.map((p, i) => (
              <div key={p.title} className={`reveal reveal-delay-${i} text-center`}>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center mb-5 shadow-elegant">
                  <p.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}