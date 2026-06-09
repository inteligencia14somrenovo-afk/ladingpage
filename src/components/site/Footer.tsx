import { Instagram, Clock, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-som-renovo-v2.png";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10 mb-12">
          <div>
            <div className="inline-flex bg-neutral-900 rounded-2xl p-3 mb-5 shadow-soft">
              <img
            src={logo}
            alt="Som Renovo — Escola de Música"
            width={220}
            height={70}
            className="h-30 sm:h-40 w-auto object-contain group-hover:scale-[1.03] transition-smooth"
          />
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Transformando vidas através da música. Aulas para todas as idades em 3 unidades em Rondônia.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/somrenovopvh"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-primary transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="font-bold mb-4">Navegação</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#sobre" className="hover:text-primary-glow transition-smooth">Sobre</a></li>
              <li><a href="#cursos" className="hover:text-primary-glow transition-smooth">Cursos</a></li>
              <li><a href="#infantil" className="hover:text-primary-glow transition-smooth">Musicalização Infantil</a></li>
              <li><a href="#diferenciais" className="hover:text-primary-glow transition-smooth">Diferenciais</a></li>
              <li><a href="#unidades" className="hover:text-primary-glow transition-smooth">Localização</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-glow" /> Unidades</div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <div className="font-semibold text-white">Porto Velho</div>
                Av. Rio Madeira, 2681 — Embratel
              </li>
              <li>
                <div className="font-semibold text-white">Ji-Paraná I</div>
                Rua João dos Santos Filho, 141
              </li>
              <li>
                <div className="font-semibold text-white">Ji-Paraná II</div>
                Rua Manoel Franco, 412
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold mb-4 flex items-center gap-2"><Clock className="w-4 h-4 text-primary-glow" /> Horários</div>
            <ul className="space-y-2 text-sm text-white/70 mb-6">
              <li><span className="text-white font-semibold">Seg a Qui:</span> 08h–12h / 14h–20h</li>
              <li><span className="text-white font-semibold">Sexta:</span> 14h–20h</li>
              <li><span className="text-white font-semibold">Sábado:</span> 08h–12h</li>
            </ul>
            <div className="font-bold mb-3 flex items-center gap-2"><Phone className="w-4 h-4 text-primary-glow" /> Contato</div>
            <ul className="space-y-1 text-sm text-white/70">
              <li>(69) 99390-6598 - Som Renovo Pvh</li>
              <li>(69) 99219-3140 - Som Renovo jipa</li>
              <li>(69) 3424-0696 - Telefone Fixo</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Som Renovo — Escola de Música. Todos os direitos reservados.</div>
          <div>somrenovo.com.br</div>
        </div>
      </div>
    </footer>
  );
}