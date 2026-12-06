import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ClipboardList, Video, Rocket } from 'lucide-react';

const STEPS = [
  { icon: MessageSquare, title: 'Briefing', text: 'Entendemos o objetivo, o público e o formato ideal para o seu evento ou conteúdo.' },
  { icon: ClipboardList, title: 'Planejamento', text: 'Roteiro, cronograma, equipe e equipamentos definidos antes do primeiro clique.' },
  { icon: Video, title: 'Captação ao vivo', text: 'Foto, vídeo, drone e transmissão no local ou no nosso estúdio no Centro Histórico.' },
  { icon: Rocket, title: 'Edição e entrega', text: 'Material finalizado, cortes para redes sociais e tudo pronto para publicar.' },
];

export const HowItWorks = ({ onOpenLead }: { onOpenLead?: () => void }) => {
  return (
    <section className="py-28 md:py-32 relative z-10" id="como-funciona">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-16 md:mb-20">
          <p className="text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-4">Processo</p>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-[0.85]">
            Como <br /> <span className="text-amber-500 led-warm-text not-italic">Funciona</span>
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative bg-bg-dark border border-zinc-800 rounded-xl p-7 md:p-8 group hover:border-primary/50 transition-colors duration-300"
            >
              <span className="absolute top-5 right-6 text-5xl font-black italic text-zinc-800 group-hover:text-primary/30 transition-colors select-none" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center mb-6">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-base font-black text-white uppercase tracking-wider italic mb-3">
                <span className="sr-only">Passo {i + 1}: </span>{s.title}
              </h3>
              <p className="text-xs text-zinc-400 font-medium leading-relaxed">{s.text}</p>
            </motion.li>
          ))}
        </ol>

        {onOpenLead && (
          <div className="mt-14 flex justify-center">
            <button onClick={onOpenLead} className="glow-btn rounded-none">Começar meu projeto</button>
          </div>
        )}
      </div>
    </section>
  );
};
