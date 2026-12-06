import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA, getServicePath } from '../constants/servicesData';
import { RecentWorksGrid } from './RecentWorksGrid';

/** Destaque do serviço de fotografia: mesmas galerias da página de Cobertura do Evento. */
export const PhotoHighlight = () => {
  const service = SERVICES_DATA.find((s) => s.id === 'cobertura-evento');
  if (!service?.portfolio?.length) return null;

  return (
    <section className="py-24 md:py-28 bg-bg-card relative border-y border-zinc-800 z-10" id="fotografia">
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-20" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="inline-flex items-center gap-2 text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-4 led-bold-text">
            <Camera className="w-3.5 h-3.5" /> Fotografia
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
            Trabalhos <br /> <span className="gradient-text-premium not-italic">Recentes.</span>
          </h2>
          <p className="text-zinc-400 text-sm font-bold uppercase tracking-wider leading-relaxed mt-6">
            Formaturas, aniversários, esportes e eventos corporativos. Clique em um projeto para abrir a galeria completa.
          </p>
        </div>

        <RecentWorksGrid items={service.portfolio} badge="Acessar Galeria" />

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to={getServicePath(service)} className="btn-vencer inline-flex items-center gap-3">
            Conhecer a cobertura de eventos <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://vencerhub.fotto.com.br/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors"
          >
            Galerias ao vivo no Fotto <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
