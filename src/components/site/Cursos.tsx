import { Piano, Music, Music2, Music3, Music4, Mic, Drum, Baby, Guitar } from "lucide-react";

const cursos = [
  { icon: Piano, name: "Piano", desc: "Do clássico ao contemporâneo, com técnica e expressão." },
  { icon: Music3, name: "Teclado", desc: "Acordes, ritmos e arranjos para tocar suas músicas favoritas." },
  { icon: Guitar, name: "Violão", desc: "Acompanhamento, dedilhado e repertório do popular ao erudito." },
  { icon: Guitar, name: "Guitarra", desc: "Técnicas, solos, efeitos e estilos do rock ao blues." },
  { icon: Drum, name: "Bateria", desc: "Ritmo, coordenação e independência para tocar com firmeza." },
  { icon: Mic, name: "Canto", desc: "Técnica vocal, respiração e interpretação artística." },
  { icon: Music4, name: "Ukulele", desc: "Instrumento leve, divertido e perfeito para começar." },
  { icon: Music, name: "Violino", desc: "Postura, afinação e expressividade do instrumento clássico." },
  { icon: Baby, name: "Musicalização Infantil", desc: "Desenvolvimento musical lúdico para crianças desde cedo." },
];

export function Cursos() {
  return (
    <section id="cursos" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Nossos Cursos</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Encontre o instrumento <span className="text-gradient-primary">que combina com você</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Aulas individuais e em grupo, com metodologia personalizada para cada idade e objetivo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cursos.map((c) => (
            <div
              key={c.name}
              className="group relative p-8 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-2 transition-smooth overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-smooth" />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-secondary text-secondary-foreground flex items-center justify-center mb-5 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-smooth">
                  <c.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{c.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{c.desc}</p>
                <a
                  href="https://wa.me/5569993906598"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-primary hover:gap-2 gap-1 transition-all"
                >
                  Saiba Mais <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}