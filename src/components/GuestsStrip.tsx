import React from 'react';
import { motion } from 'motion/react';

// Versões otimizadas (800px) geradas a partir de /images/pesonalidades.
const GUESTS = [
  { src: '/images/pesonalidades/web/BC001-56.jpg', position: 'object-top' },
  { src: '/images/pesonalidades/web/IMG_9256.jpg', position: 'object-top' },
  { src: '/images/pesonalidades/web/PV048-85.jpg', position: 'object-center' },
  { src: '/images/pesonalidades/web/_MG_1819.jpg', position: 'object-top' },
  { src: '/images/pesonalidades/web/EJ015-13.jpg', position: 'object-center' },
  { src: '/images/pesonalidades/web/IMG_2180.jpg', position: 'object-top' },
];

export const GuestsStrip = () => {
  return (
    <section className="py-24 md:py-28 relative z-10 border-y border-border-dark bg-bg-card/60" id="quem-passou">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-12 text-center">
          <p className="text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-4">Gravado no nosso estúdio</p>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-[0.9]">
            Quem já passou{' '}<span className="text-amber-500 led-warm-text not-italic pl-[0.25em]">por aqui?</span>
          </h2>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GUESTS.map((g, i) => (
            <motion.li
              key={g.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-zinc-800 group-hover:border-amber-500/50 transition-colors duration-300">
                <img
                  src={g.src}
                  alt="Convidado em gravação no estúdio Vencer Hub"
                  loading="lazy"
                  className={`h-full w-full object-cover ${g.position} grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500`}
                />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
