import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Users, Video, Radio, Building2 } from 'lucide-react';

export const AssembleiaSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#070b09] via-black to-bg-dark border-t border-b border-emerald-500/20 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left / Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-[0.25em]">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Ecossistema Click Síndico · Porto Alegre
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase italic tracking-tight leading-[0.95]">
              Assembleia <br />
              <span className="text-emerald-400 not-italic">Inteligente</span>
            </h2>

            <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-xl font-medium">
              Sua próxima assembleia condominial precisa ser <strong className="text-white">profissional</strong>, não improvisada. 
              A Vencer Hub assume toda a operação técnica — câmeras, microfones, transmissão ao vivo, votação digital e gravação completa — para você focar no que importa: <strong className="text-emerald-400">conduzir as decisões</strong>.
            </p>

            {/* Feature Bullets */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              {[
                { text: 'Equipe técnica presencial do início ao fim', icon: Users },
                { text: 'Transmissão e votação híbrida sem travamentos', icon: Radio },
                { text: 'Gravação oficial para atas e transparência', icon: Video },
                { text: 'Zero preocupação técnica para o síndico', icon: ShieldCheck },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-xs text-zinc-200 font-bold leading-tight">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/sindico"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] group"
              >
                Diagnóstico Gratuito da Assembleia
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/sindico"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-zinc-700 hover:border-emerald-500/60 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors bg-zinc-900/60"
              >
                Conhecer a Solução Completa
              </Link>
            </div>

            <p className="text-[11px] text-zinc-500 font-medium">
              Diagnóstico online em 1 minuto · Exclusivo para Síndicos e Administradoras
            </p>
          </div>

          {/* Right / Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-zinc-950 border border-emerald-500/30 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />

              <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-white">Ecossistema Condominial</span>
                </div>
                <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Ao Vivo & Presencial
                </span>
              </div>

              <div className="py-6 space-y-4">
                <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-400">Assembleias Realizadas</p>
                    <p className="text-2xl font-black text-white mt-0.5">+40 Condomínios</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>

                <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-400">Formato Disponível</p>
                    <p className="text-sm font-black text-emerald-400 mt-0.5">Presencial · Híbrida · 100% Online</p>
                  </div>
                  <Radio className="w-5 h-5 text-zinc-500" />
                </div>

                <div className="bg-gradient-to-r from-emerald-950/60 to-zinc-900 border border-emerald-500/20 rounded-2xl p-4">
                  <p className="text-xs text-zinc-300 italic leading-relaxed">
                    "Você cuida das decisões e da ordem da pauta. A equipe técnica da Vencer cuida de cada detalhe audiovisual."
                  </p>
                </div>
              </div>

              <Link
                to="/sindico"
                className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-black text-xs uppercase tracking-widest rounded-xl transition-all"
              >
                Acessar Página do Síndico →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
