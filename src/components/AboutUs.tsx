import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Rocket, Network } from 'lucide-react';

export const AboutUs = () => {
  return (
    <section className="py-32 bg-bg-card relative z-10" id="sobre">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div>
              <p className="text-[10px] uppercase font-black tracking-[0.4em] text-amber-500 mb-4 led-warm-text">Sobre a Vencer Hub</p>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
                Eventos & <br/> <span className="gradient-text-premium not-italic">Transmissões.</span>
              </h2>
            </div>
            
            <p className="text-zinc-300 text-xl leading-relaxed font-medium uppercase tracking-tight">
              A Vencer Hub é especializada em eventos e transmissões. Cuidamos da comunicação e da cobertura do seu evento e, no nosso estúdio no Centro Histórico de Porto Alegre, produzimos podcasts, transmissões e conteúdo audiovisual.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2 p-6 glass-card led-warm-glow hover:border-amber-500/30 transition-all border border-zinc-800">
                <div className="flex items-center gap-2 text-amber-500 mb-2">
                  <Target className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Eventos</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-bold uppercase leading-relaxed tracking-wider">Site, landing page, design e cobertura em foto, vídeo e drone.</p>
              </div>
              <div className="space-y-2 p-6 glass-card led-warm-glow hover:border-amber-500/30 transition-all border border-zinc-800">
                <div className="flex items-center gap-2 text-amber-500 mb-2">
                  <Eye className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Transmissões</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-bold uppercase leading-relaxed tracking-wider">Podcast, transmissão ao vivo, captação, edição e produção audiovisual.</p>
              </div>
            </div>
          </div>

           <div className="relative">
             <div className="aspect-square bg-bg-dark border border-zinc-800 p-2 transform -rotate-2 hover:rotate-0 transition-all duration-700 led-warm-glow shadow-xl">
               <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent pointer-events-none z-20" />
               <img 
                 src="/images/centro/_U1A1741.jpg"
                 alt="Gravação de podcast com transmissão ao vivo no estúdio Vencer Hub"
                 className="w-full h-full object-cover relative z-10 transition-all duration-700 filter contrast-125"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute -bottom-10 -right-10 bg-amber-500 p-10 hidden md:block z-30 skew-x-[10deg] shadow-[0_0_40px_rgba(245,158,11,0.5)]">
                  <Network className="w-10 h-10 text-black mb-4 skew-x-[-10deg]" />
                  <p className="text-black font-black text-sm uppercase tracking-widest skew-x-[-10deg]">Vencer<br/>O Mercado</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
