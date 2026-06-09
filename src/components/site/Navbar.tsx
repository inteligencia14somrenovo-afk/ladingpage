import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-som-renovo-v2.png";

const links = [
  { href: "#top", label: "Home" },
  { href: "#sobre", label: "Sobre a Som Renovo" },
  { href: "#cursos", label: "Cursos" },
  { href: "#infantil", label: "Kids" },
  { href: "#unidades", label: "Localização" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const socialIconClass =
    "w-9 h-9 rounded-full flex items-center justify-center transition-smooth";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className={`container mx-auto flex items-center justify-between px-6 transition-all duration-300${
    scrolled ? "py-2" : "py-4"
        }`} >
        <a
          href="#top"
          className={`flex items-center transition-smooth ${
            scrolled
              ? "bg-transparent"
              : "bg-transparent"
          }`}
        >
          <img
            src={logo}
            alt="Som Renovo — Escola de Música"
            width={220}
            height={70}
            className={`w-auto object-contain transition-all duration-300 ${
                  scrolled
                   ? "h-16 sm:h-20"
                   : "h-30 sm:h-40"
            }`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-xs lg:text-sm font-medium transition-smooth relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 hover:after:w-full after:bg-primary after:transition-all ${
                scrolled ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white drop-shadow"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 lg:gap-3">
          <a
            href="https://www.instagram.com/somrenovopvh"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className={`${socialIconClass} ${
              scrolled
                ? "bg-muted hover:bg-primary/10 text-foreground/70 hover:text-primary"
                : "bg-white/20 backdrop-blur hover:bg-white/30 text-white"
            }`}
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/5569993906598?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20aula%20experimental."
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className={`${socialIconClass} ${
              scrolled
                ? "bg-muted hover:bg-primary/10 text-foreground/70 hover:text-primary"
                : "bg-white/20 backdrop-blur hover:bg-white/30 text-white"
            }`}
          >
            <FaWhatsapp className="w-4 h-4" />
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <a
            href="https://www.instagram.com/somrenovopvh"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className={`${socialIconClass} ${
              scrolled
                ? "bg-muted text-foreground/70"
                : "bg-white/20 backdrop-blur text-white"
            }`}
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/5569993906598?text=Olá!%20Quero%20agendar%20uma%20aula%20experimental."
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className={`${socialIconClass} ${
              scrolled
                ? "bg-muted text-foreground/70"
                : "bg-white/20 backdrop-blur text-white"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className={`p-2 rounded-lg transition-smooth ${
              scrolled ? "text-foreground hover:bg-muted" : "text-white bg-black/30 backdrop-blur"
            }`}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border animate-fade-up">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80 hover:text-primary font-medium"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://www.instagram.com/somrenovopvh"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5569993906598"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
            <a
              href="https://wa.me/5569993906598"
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-center px-5 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold"
            >
              Aula Experimental
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
