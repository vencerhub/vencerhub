import React from 'react';
import { motion } from 'motion/react';
import { ServicePortfolioItem } from '../types';

/** Grade de cards "Trabalhos Recentes": cada card abre a galeria/projeto em nova aba. */
export const RecentWorksGrid = ({ items, badge }: { items: ServicePortfolioItem[]; badge: string }) => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {items.map((item, index) => (
      <motion.a
        key={index}
        href={item.url}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group block relative rounded-xl overflow-hidden glass-card border border-zinc-800 hover:border-primary/40 transition-all duration-500 h-[380px] led-bold-glow"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

        {/* Hover visual highlight border overlay */}
        <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/25 rounded-xl transition-all duration-500 z-20 pointer-events-none" />

        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover filter contrast-110 saturate-50 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700"
        />

        <div className="absolute bottom-0 left-0 w-full p-8 z-20">
          <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase tracking-widest rounded-full mb-3">
            {badge}
          </span>
          <h4 className="text-xl font-black uppercase text-white tracking-tight leading-tight mb-2 group-hover:text-primary transition-colors">
            {item.title}
          </h4>
          <p className="text-[10px] text-zinc-400 font-bold uppercase leading-normal tracking-wide">
            {item.description}
          </p>
        </div>
      </motion.a>
    ))}
  </div>
);
