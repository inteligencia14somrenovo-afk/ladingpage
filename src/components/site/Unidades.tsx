import { useState } from "react";
import { MapPin, MessageCircle, Navigation } from "lucide-react";

type Unidade = {
  id: string;
  nome: string;
  cidade: string;
  endereco: string;
  bairro: string;
  whatsapp: string;
  whatsappLabel: string;
  maps: string;
  // SVG coords (viewBox 0 0 600 500)
  x: number;
  y: number;
};

const unidades: Unidade[] = [
  {
    id: "pvh",
    nome: "Porto Velho",
    cidade: "Porto Velho — RO",
    endereco: "Av. Rio Madeira, 2681",
    bairro: "Embratel",
    whatsapp: "5569993906598",
    whatsappLabel: "(69) 99390-6598",
    maps: "https://www.google.com/maps/search/?api=1&query=Av.+Rio+Madeira+2681+Embratel+Porto+Velho",
    x: 145,
    y: 175,
  },
  {
    id: "jp1",
    nome: "Ji-Paraná — Unidade 1",
    cidade: "Ji-Paraná — RO",
    endereco: "Rua João dos Santos Filho, 141",
    bairro: "2 de Abril",
    whatsapp: "5569992193140",
    whatsappLabel: "(69) 99219-3140",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+João+dos+Santos+Filho+141+Ji-Paraná",
    x: 395,
    y: 310,
  },
  {
    id: "jp2",
    nome: "Ji-Paraná — Unidade 2",
    cidade: "Ji-Paraná — RO",
    endereco: "Rua Manoel Franco, 412",
    bairro: "Nova Brasília",
    whatsapp: "556934240696",
    whatsappLabel: "(69) 3424-0696",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+Manoel+Franco+412+Nova+Brasília+Ji-Paraná",
    x: 420,
    y: 330,
  },
];

export function Unidades() {
  const [active, setActive] = useState<string>("pvh");

  return (
    <section id="unidades" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Onde estamos</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Estamos mais <span className="text-gradient-primary">perto de você</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A Som Renovo está presente em <strong>Porto Velho</strong> e <strong>Ji-Paraná</strong>, levando música, acolhimento e transformação para mais perto de cada família em Rondônia.
          </p>
        </div>

        {/* Map */}
        <div className="relative max-w-4xl mx-auto mb-16 reveal reveal-delay-1">
          <div className="aspect-[6/5] rounded-3xl bg-gradient-to-br from-muted/60 to-background border border-border shadow-card p-6 md:p-10 relative overflow-hidden">
            <div className="absolute top-4 left-6 text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground">Rondônia</div>
            <svg viewBox="0 0 600 500" className="w-full h-full" role="img" aria-label="Mapa de Rondônia com as unidades Som Renovo">
              {/* Stylized Rondônia silhouette */}
              <path
                d="M70 140 L130 95 L200 90 L260 120 L320 110 L380 140 L440 130 L500 170 L530 220 L520 280 L490 330 L460 380 L420 410 L360 420 L300 410 L240 400 L190 380 L150 340 L110 300 L80 250 L65 195 Z"
                fill="oklch(0.96 0.02 27)"
                stroke="oklch(0.55 0.24 27 / 0.35)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Faint inner contour */}
              <path
                d="M120 180 L200 150 L300 160 L400 170 L470 220 L470 310 L400 370 L300 380 L210 360 L150 310 L120 240 Z"
                fill="none"
                stroke="oklch(0.55 0.24 27 / 0.15)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />

              {/* Markers */}
              {unidades.map((u) => {
                const isActive = active === u.id;
                return (
                  <g
                    key={u.id}
                    onClick={() => setActive(u.id)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle cx={u.x} cy={u.y} r="22" fill="oklch(0.55 0.24 27 / 0.18)">
                        <animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle
                      cx={u.x}
                      cy={u.y}
                      r={isActive ? 12 : 8}
                      fill="oklch(0.55 0.24 27)"
                      stroke="white"
                      strokeWidth="3"
                      className="transition-all duration-300"
                    />
                    <text
                      x={u.x + 18}
                      y={u.y + 5}
                      fontSize="14"
                      fontWeight={isActive ? 700 : 600}
                      fill="oklch(0.15 0 0)"
                      className="select-none"
                    >
                      {u.id === "pvh" ? "Porto Velho" : u.id === "jp1" ? "Ji-Paraná I" : "Ji-Paraná II"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Unit cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {unidades.map((u) => {
            const isActive = active === u.id;
            return (
              <button
                type="button"
                key={u.id}
                onClick={() => setActive(u.id)}
                className={`group text-left flex flex-col p-8 rounded-2xl bg-card border shadow-card hover:shadow-elegant hover:-translate-y-2 transition-smooth reveal ${
                  isActive ? "border-primary ring-2 ring-primary/30" : "border-border"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-smooth ${
                  isActive ? "bg-gradient-primary scale-110" : "bg-gradient-primary group-hover:scale-110"
                }`}>
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">{u.cidade}</div>
                <h3 className="text-xl font-bold mb-3 leading-tight">{u.nome}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.endereco}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">{u.bairro}</p>
                <p className="text-sm font-semibold mb-6">{u.whatsappLabel}</p>
                <div className="mt-auto flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${u.whatsapp}?text=Olá!%20Quero%20agendar%20uma%20aula%20experimental.`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold text-sm hover:scale-[1.02] transition-smooth"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                  <a
                    href={u.maps}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-muted transition-smooth"
                  >
                    <Navigation className="w-4 h-4" /> Como chegar
                  </a>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}