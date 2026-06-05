import { Brain, Hand, Palette, Target, Users2, Smile } from "lucide-react";
import kidsViolin from "@/assets/kids-violin.jpg";

const items = [
  { icon: Brain, title: "Desenvolvimento cognitivo", desc: "Estimula memória, raciocínio e concentração." },
  { icon: Hand, title: "Coordenação motora", desc: "Aprimora movimentos finos e percepção corporal." },
  { icon: Palette, title: "Criatividade", desc: "Liberdade para imaginar, criar e se expressar." },
  { icon: Target, title: "Disciplina", desc: "Constrói foco, paciência e autoconfiança." },
  { icon: Users2, title: "Socialização", desc: "Conexão com outras crianças em grupo." },
  { icon: Smile, title: "Aprendizado divertido", desc: "Música, brincadeira e descoberta caminham juntos." },
];

export function Infantil() {
  return (
    <section id="infantil" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative reveal">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-elegant img-zoom">
              <img
                src={kidsViolin}
                alt="Criança aprendendo violino com professora"
                loading="lazy"
                width={1200}
                height={1500}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-primary text-primary-foreground rounded-2xl shadow-elegant p-6 max-w-[220px]">
              <div className="text-3xl font-bold mb-1">3 a 12 anos</div>
              <div className="text-sm opacity-90">Musicalização infantil lúdica e afetiva</div>
            </div>
          </div>

          <div className="order-1 lg:order-2 reveal reveal-delay-1">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Musicalização Infantil</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Música que <span className="text-gradient-primary">desperta</span> o melhor de cada criança
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              A musicalização vai muito além de tocar um instrumento. É um caminho de descoberta que forma talentos, valores e sonhos.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((i) => (
                <div key={i.title} className="flex gap-3 p-4 rounded-xl hover:bg-muted/50 transition-smooth">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <i.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm mb-0.5">{i.title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{i.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}