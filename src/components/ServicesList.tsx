import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SERVICES_DATA, SERVICE_CATEGORIES, getServicePath } from '../constants/servicesData';

export const ServicesList = () => {
  return (
    <section className="py-28 md:py-32 bg-transparent relative overflow-hidden" id="servicos">
      <div className="absolute inset-0 bg-bg-dark/50 z-0" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="mb-16 md:mb-20">
          <p className="text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-4">O que fazemos</p>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-[0.85]">
            Nossos <br/> <span className="text-amber-500 led-warm-text not-italic">Serviços</span>
          </h2>
        </div>

        {SERVICE_CATEGORIES.map((category) => (
        <div key={category.id} id={`servicos-${category.id}`} className="mb-20 last:mb-0">
          <div className="mb-8">
            <h3 className="text-2xl md:text-4xl font-black text-white uppercase italic tracking-tighter">
              {category.label}
            </h3>
            <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider mt-2">{category.description}</p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-transparent">
          {SERVICES_DATA.filter((s) => s.category === category.id).map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="h-full"
            >
              <Link
                to={getServicePath(s)}
                className="bg-bg-dark p-7 md:p-8 group hover:bg-amber-500/[0.07] border border-zinc-800 hover:border-amber-500/50 transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-full rounded-xl cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 block"
              >
                <div className="absolute top-4 right-4 text-[8px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-amber-500 transition-colors bg-zinc-900/80 px-2 py-1 rounded">
                  [{s.tag}]
                </div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/0 group-hover:bg-amber-500/15 blur-[45px] rounded-full transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center mb-6 border border-amber-500/20 group-hover:border-amber-500/60 group-hover:bg-amber-500/20 rounded-lg transition-all">
                    <s.icon className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform" />
                  </div>

                  <h4 className="text-base font-black text-white uppercase tracking-wider mb-3 italic group-hover:text-amber-400 transition-colors">
                    {s.title}
                  </h4>

                  <p className="text-xs text-zinc-400 font-medium leading-relaxed tracking-tight mb-6">
                    {s.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 group-hover:border-amber-500/30 flex items-center justify-between transition-colors">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-500 group-hover:text-amber-300 flex items-center gap-1.5 transition-colors">
                    Ver detalhes
                  </span>
                  <div className="w-7 h-7 rounded-full bg-zinc-900 group-hover:bg-amber-500 group-hover:text-black text-zinc-400 flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        </div>
        ))}
      </div>
    </section>
  );
};


