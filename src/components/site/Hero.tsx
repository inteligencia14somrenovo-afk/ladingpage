import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import heroPiano from "@/assets/hero-piano.jpg";
import heroGuitar from "@/assets/hero-guitar.jpg";
import heroSing from "@/assets/hero-sing.jpg";

const slides = [
  {
    image: heroPiano,
    title: "A música começa aqui",
    subtitle: "Uma jornada que começa no primeiro acorde.",
  },
  {
    image: heroSing,
    title: "Desperte talentos",
    subtitle: "Musicalização que floresce desde a infância.",
  },
  {
    image: heroGuitar,
    title: "Viva a experiência musical",
    subtitle: "Da primeira nota ao palco, momentos que ficam para a vida.",
  },
  {
    image: heroPiano,
    title: "Aprender pode ser mágico",
    subtitle: "Som Renovo — renovando vidas através da música.",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <section
      id="top"
      className="relative h-screen min-h-[640px] w-full overflow-hidden text-primary-foreground"
    >
      {/* Slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt={s.title}
            className={`absolute inset-0 h-full w-full object-cover ${
              i === index ? "animate-ken-burns" : ""
            }`}
            key={`${i}-${index === i ? "active" : "idle"}`}
            {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          />
          {/* Cinematic overlay — lighter so the image leads */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/70" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <h1
              key={`title-${index}`}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5 animate-fade-up"
            >
              {slides[index].title}
            </h1>
            <p
              key={`sub-${index}`}
              className="text-base sm:text-lg md:text-xl text-white/85 mb-10 leading-relaxed animate-fade-up"
              style={{ animationDelay: "0.15s" }}
            >
              {slides[index].subtitle}
            </p>
            <a
              href="https://wa.me/5569993906598?text=Olá!%20Quero%20agendar%20uma%20aula%20experimental."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-105 transition-smooth animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              Agendar Aula
            </a>
          </div>
        </div>
      </div>

      {/* Side arrows */}
      <button
        onClick={() => go(-1)}
        aria-label="Slide anterior"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 sm:h-12 sm:w-12 rounded-full border border-white/25 bg-white/5 backdrop-blur flex items-center justify-center text-white/80 hover:bg-white/15 hover:text-white transition-smooth"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Próximo slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 sm:h-12 sm:w-12 rounded-full border border-white/25 bg-white/5 backdrop-blur flex items-center justify-center text-white/80 hover:bg-white/15 hover:text-white transition-smooth"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Scroll cue */}
      <a
        href="#sobre"
        className="hidden md:flex absolute bottom-6 right-8 z-10 items-center gap-2 text-white/70 text-xs uppercase tracking-widest hover:text-white transition-smooth"
      >
        Role para descobrir
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}