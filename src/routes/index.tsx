import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Sobre } from "@/components/site/Sobre";
import { Cursos } from "@/components/site/Cursos";
import { Infantil } from "@/components/site/Infantil";
import { Unidades } from "@/components/site/Unidades";
import { Depoimentos } from "@/components/site/Depoimentos";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { Palco } from "@/components/site/Palco";
import { useReveal } from "@/hooks/use-reveal";

import "leaflet/dist/leaflet.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Som Renovo — Escola de Música em Rondônia" },
      { name: "description", content: "Aulas de música para crianças, adolescentes e adultos. Piano, violão, canto, bateria e mais. 3 unidades em Porto Velho e Ji-Paraná." },
      { property: "og:title", content: "Som Renovo — Escola de Música" },
      { property: "og:description", content: "Transformando vidas através da música. Agende sua aula experimental gratuita." },
    ],
    links: [{ rel: "canonical",
              href: "/",
           }, {
              rel: "icon",
              type: "image/png",
              href: "/favicon.png",
           },
         ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Cursos />
        <Infantil />
        <Palco />       
        <Unidades />
        <Depoimentos />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
