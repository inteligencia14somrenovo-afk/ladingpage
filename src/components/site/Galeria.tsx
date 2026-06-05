import heroPiano from "@/assets/hero-piano.jpg";
import heroGuitar from "@/assets/hero-guitar.jpg";
import heroSing from "@/assets/hero-sing.jpg";
import stage from "@/assets/stage-recital.jpg";
import drums from "@/assets/gallery-drums.jpg";
import choir from "@/assets/gallery-choir.jpg";
import acoustic from "@/assets/gallery-acoustic.jpg";
import violin from "@/assets/kids-violin.jpg";

const items = [
  { src: heroPiano,  label: "Piano",   h: "row-span-2" },
  { src: drums,      label: "Bateria", h: "" },
  { src: choir,      label: "Coral",   h: "" },
  { src: stage,      label: "Recital", h: "row-span-2" },
  { src: acoustic,   label: "Violão",  h: "" },
  { src: heroSing,   label: "Canto",   h: "" },
  { src: heroGuitar, label: "Palco",   h: "" },
  { src: violin,     label: "Violino", h: "" },
];

export function Galeria() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Galeria</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Momentos da <span className="text-gradient-primary">Som Renovo</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Aulas, recitais e bastidores que mostram a energia da nossa escola.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
          {items.map((it, idx) => (
            <div
              key={idx}
              className={`relative ${it.h} rounded-2xl overflow-hidden group cursor-pointer shadow-card hover:shadow-elegant transition-smooth img-zoom reveal`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover zoom-target"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-smooth" />
              <div className="absolute bottom-4 left-4 text-white font-semibold tracking-wide">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}