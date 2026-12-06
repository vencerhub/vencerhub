import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_VIDEOS,
  PortfolioCategoryId,
  PortfolioVideo,
  youtubePlaylistUrl,
  youtubeThumb,
} from '../constants/portfolioData';

type Filter = 'todos' | PortfolioCategoryId;
const INITIAL = 6;

export const Portfolio = () => {
  const [filter, setFilter] = useState<Filter>('todos');
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState<PortfolioVideo | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const list = filter === 'todos' ? PORTFOLIO_VIDEOS : PORTFOLIO_VIDEOS.filter((v) => v.category === filter);
  const visible = expanded ? list : list.slice(0, INITIAL);
  const activeCategory = PORTFOLIO_CATEGORIES.find((c) => c.id === filter);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPlaying(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [playing]);

  const tabs: { id: Filter; label: string }[] = [{ id: 'todos', label: 'Todos' }, ...PORTFOLIO_CATEGORIES];

  return (
    <section className="py-28 md:py-32 relative z-10" id="portfolio">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-4">Portfólio</p>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-[0.85]">
              Nossos <br /> <span className="text-amber-500 led-warm-text not-italic">Vídeos</span>
            </h2>
          </div>
          <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider max-w-sm">
            Eventos, esportes e lutas, cursos e campanhas: produções reais captadas e editadas pela nossa equipe.
          </p>
        </div>

        <div role="tablist" aria-label="Filtrar vídeos por categoria" className="flex gap-2 overflow-x-auto pb-2 mb-10 -mx-6 px-6 md:mx-0 md:px-0">
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => { setFilter(t.id); setExpanded(false); }}
                className={`flex-shrink-0 px-5 py-2.5 text-[11px] font-black uppercase tracking-widest border transition-all duration-300 ${
                  active
                    ? 'bg-primary text-black border-primary shadow-[0_0_20px_var(--color-primary-glow)]'
                    : 'bg-bg-dark text-zinc-400 border-zinc-800 hover:border-primary/50 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((v, i) => (
              <motion.button
                key={v.youtubeId}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(i, 6) * 0.04 }}
                onClick={() => setPlaying(v)}
                className="group relative aspect-video overflow-hidden rounded-xl border border-zinc-800 hover:border-primary/60 bg-bg-card text-left focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-300"
                aria-label={`Assistir: ${v.title}`}
              >
                <img
                  src={youtubeThumb(v.youtubeId)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 flex items-center justify-center bg-primary/90 text-black rounded-full opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-[0_0_30px_var(--color-primary-glow)]">
                    <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500">
                    {PORTFOLIO_CATEGORIES.find((c) => c.id === v.category)?.label}
                  </span>
                  <h3 className="mt-1 text-sm font-black text-white uppercase italic tracking-tight leading-tight line-clamp-2">
                    {v.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {list.length > INITIAL && (
            <button onClick={() => setExpanded((e) => !e)} className="btn-vencer">
              {expanded ? 'Ver menos' : `Ver mais vídeos (${list.length - INITIAL})`}
            </button>
          )}
          {activeCategory?.playlists.map((pl) => (
            <a
              key={pl.id}
              href={youtubePlaylistUrl(pl.id)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors"
            >
              Playlist de {pl.label} no YouTube <ArrowUpRight className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-10"
            onClick={() => setPlaying(null)}
            role="dialog"
            aria-modal="true"
            aria-label={playing.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                onClick={() => setPlaying(null)}
                className="absolute -top-12 right-0 flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-zinc-300 hover:text-primary"
                aria-label="Fechar vídeo"
              >
                Fechar <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-zinc-800 led-bold-glow bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&rel=0`}
                  title={playing.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <p className="mt-4 text-sm font-black text-white uppercase italic tracking-tight">{playing.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
