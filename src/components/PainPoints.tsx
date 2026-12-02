import React from 'react';

export const PainPoints = () => {
  return (
    <section className="py-32 bg-transparent relative z-10" id="estudio">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="relative h-[400px] border border-zinc-800 overflow-hidden group led-warm-glow opacity-90 hover:opacity-100 transition-all duration-700">
           {/* Cinematic Ambient Image */}
           <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent z-10" />
           <img 
             src="/images/centro/_U1A1670.jpg" 
             alt="Gravação de podcast no estúdio Vencer Hub"
             loading="lazy"
             className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-1000"
             referrerPolicy="no-referrer"
           />
           <div className="absolute bottom-10 left-10 z-20 max-w-2xl">
             <h3 className="text-3xl font-black text-amber-500 uppercase italic tracking-tighter mb-4 led-warm-text">Estúdio no Centro Histórico</h3>
             <p className="text-zinc-300 font-medium leading-relaxed">Estrutura própria para gravações, podcasts e transmissões, na R. dos Andradas, em Porto Alegre.</p>
           </div>
        </div>

      </div>
    </section>
  );
};
