import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const depoimentos = [
  { nome: "Lays Pinheiro", papel: "Mãe de aluna", texto: "Adoro as aulas! Minha filha desenvolveu muito seus talentos! Obrigada pela dedicação dos professores!" },
  { nome: "Wallace Policarpo", papel: "Cliente", texto: "Melhor escola musical de Rondônia, exelente atendimento, melhores condições, ambiente top!" },
  { nome: "Elisabete Roque", papel: "Mãe de aluno", texto: "Ótima escola de música, boa localização, professores capacitados e atenciosos. Recomendo." },
  { nome: "Alice Athayde", papel: "Aluna", texto: "A experiência é otima, adorei os professores, e consegui aprender rápido, as aulas sao bem didáticas e dinâmicas, eu nao sou mt fã de teoria mas confesso que gostei da forma q passaram, o livro nao é complicado e tem bastante imagens." },
];

export function Depoimentos() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % depoimentos.length);
  const prev = () => setI((p) => (p - 1 + depoimentos.length) % depoimentos.length);
  const d = depoimentos[i];

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Depoimentos</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Histórias que <span className="text-gradient-primary">inspiram</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            O que alunos e famílias falam sobre a experiência Som Renovo.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative p-10 md:p-14 rounded-3xl bg-card border border-border shadow-elegant">
            <Quote className="absolute -top-6 left-10 w-12 h-12 text-primary fill-primary" />
            <div className="flex gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <p key={i} className="text-xl md:text-2xl leading-relaxed font-medium mb-8 animate-fade-up">
              "{d.texto}"
            </p>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="font-bold text-lg">{d.nome}</div>
                <div className="text-sm text-muted-foreground">{d.papel}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="w-11 h-11 rounded-full border border-border hover:bg-muted flex items-center justify-center transition-smooth" aria-label="Anterior">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={next} className="w-11 h-11 rounded-full bg-gradient-primary text-primary-foreground hover:scale-105 flex items-center justify-center transition-smooth" aria-label="Próximo">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {depoimentos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-2 bg-border"}`}
                aria-label={`Depoimento ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}