import { Heart, Sparkles, Building2, Mic2 } from "lucide-react";
import aboutHands from "@/assets/about-hands.jpg";

const cards = [
  { icon: Heart, title: "Ensino Personalizado", desc: "Cada aluno tem seu ritmo, seus sonhos e seu plano de evolução." },
  { icon: Sparkles, title: "Aprendizado Lúdico", desc: "Música, criatividade e descoberta caminhando juntas, em cada aula." },
  { icon: Building2, title: "Estrutura Moderna", desc: "Salas acústicas, instrumentos profissionais e ambiente acolhedor." },
  { icon: Mic2, title: "Recitais e Experiências", desc: "Apresentações que transformam o aprendizado em momentos inesquecíveis." },
];

export function Sobre() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="reveal">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">A Escola</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Uma escola que ensina música <span className="text-gradient-primary">e forma pessoas</span>.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Há mais de 10 anos, a Som Renovo transforma vidas através da música. Com 3 unidades em Rondônia, recebemos crianças a partir de 4 anos, adolescentes e adultos em um ambiente acolhedor, inspirador e preparado para desenvolver talentos.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Nossa estrutura moderna e metodologia prática e intuitiva totalmente personalizada tornam o aprendizado mais leve e eficiente, com materiais proprios e dinamicos facil de entender, conduzimos cada aluno da primeira nota ao palco. Venha conhecer a Som Renovo e viver essa experiência musical!
            </p>
          </div>
          <div className="relative reveal reveal-delay-1">
            <div className="aspect-[4/5] rounded-3xl shadow-elegant overflow-hidden relative img-zoom">
              <img
                src={aboutHands}
                alt="Mãos de criança tocando piano"
                loading="lazy"
                width={1200}
                height={1500}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background rounded-2xl shadow-elegant p-6 max-w-[200px] border border-border">
              <div className="text-4xl font-bold text-gradient-primary">+10</div>
              <div className="text-sm text-muted-foreground">anos transformando vidas pela música</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="group p-8 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-2 transition-smooth">
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
                <c.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}