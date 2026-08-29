import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera, Mic, Monitor, Video, Users, Shield, CheckCircle, Wifi,
  ChevronRight, ChevronDown, Play, ArrowRight, MessageCircle,
  Star, Clock, Building2, BarChart3, Zap, X, Menu, Volume2,
  ThumbsUp, Award, Globe, Headphones
} from 'lucide-react';
import { CONFIG, buildWhatsAppUrl, track } from './config';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

// ─── Types ────────────────────────────────────────────────────────────────────
interface QuizAnswers {
  profile?: string;
  units?: string;
  deadline?: string;
  format?: string;
  challenge?: string;
  current_usage?: string;
  name?: string;
  whatsapp?: string;
  condo?: string;
  consent?: boolean;
}

// ─── Quiz data ────────────────────────────────────────────────────────────────
const QUIZ_STEPS = [
  {
    id: 'profile',
    question: 'Qual é o seu perfil?',
    options: ['Síndico profissional', 'Síndico morador', 'Administradora', 'Assessor condominial', 'Outro'],
  },
  {
    id: 'units',
    question: 'Quantas unidades possui o condomínio?',
    options: ['Até 50', '51 a 100', '101 a 200', '201 a 400', 'Mais de 400'],
  },
  {
    id: 'deadline',
    question: 'Quando deve acontecer sua próxima assembleia?',
    options: ['Nos próximos 30 dias', 'Entre 30 e 60 dias', 'Entre 60 e 90 dias', 'Mais de 90 dias', 'Ainda não temos data'],
  },
  {
    id: 'format',
    question: 'Como você pretende realizar essa assembleia?',
    options: ['Presencial', 'Híbrida', '100% online', 'Ainda não decidimos'],
  },
  {
    id: 'challenge',
    question: 'Qual é hoje o maior desafio?',
    options: [
      'Aumentar a participação dos moradores',
      'Evitar problemas técnicos',
      'Organizar votação e participação online',
      'Registrar melhor o que acontece',
      'Ter mais transparência na prestação de contas',
      'Tirar a operação técnica das mãos do síndico',
      'Ainda estou entendendo as opções',
    ],
  },
  {
    id: 'current_usage',
    question: 'Hoje vocês já utilizam transmissão ou votação online?',
    options: ['Sim, funciona bem', 'Sim, mas temos dificuldades', 'Não', 'Apenas em algumas assembleias'],
  },
];

function getResultBenefits(answers: QuizAnswers): { title: string; desc: string }[] {
  const benefits: { title: string; desc: string }[] = [];

  if (answers.challenge?.includes('participação')) {
    benefits.push({ title: 'Participação híbrida estruturada', desc: 'Moradores participam de qualquer lugar com transmissão profissional.' });
    benefits.push({ title: 'Plataforma de votação', desc: 'Votação facilitada para presenciais e remotos.' });
  }
  if (answers.challenge?.includes('técnic')) {
    benefits.push({ title: 'Equipe técnica presencial', desc: 'Profissionais dedicados à operação durante toda a assembleia.' });
    benefits.push({ title: 'Áudio e vídeo profissional', desc: 'Câmeras, microfones e transmissão operados pela Vencer.' });
  }
  if (answers.challenge?.includes('registro') || answers.challenge?.includes('transparência')) {
    benefits.push({ title: 'Gravação profissional', desc: 'Registro audiovisual da assembleia para documentação e transparência.' });
    benefits.push({ title: 'Apoio à prestação de contas', desc: 'Material gravado para consulta futura dos condôminos.' });
  }
  if (answers.challenge?.includes('síndico') || answers.challenge?.includes('operação técnica')) {
    benefits.push({ title: 'Equipe Vencer assume a operação', desc: 'O síndico foca nas decisões. Nós cuidamos da tecnologia.' });
    benefits.push({ title: 'Suporte técnico completo', desc: 'Do início ao fim da assembleia, sem preocupação técnica.' });
  }
  if (answers.challenge?.includes('votação')) {
    benefits.push({ title: 'Votação digital facilitada', desc: 'Plataforma de votação para presenciais e condôminos remotos.' });
    benefits.push({ title: 'Transmissão profissional', desc: 'Todos acompanham a reunião em tempo real, independente de onde estão.' });
  }
  if (benefits.length === 0) {
    benefits.push({ title: 'Operação técnica completa', desc: 'Câmeras, áudio, transmissão e suporte durante toda a assembleia.' });
    benefits.push({ title: 'Equipe especializada', desc: 'Profissionais focados na operação para que a reunião flua.' });
    benefits.push({ title: 'Transmissão e gravação', desc: 'Registro profissional para transparência e consulta futura.' });
  }
  return benefits.slice(0, 3);
}

// ─── Sticky CTA ──────────────────────────────────────────────────────────────
function StickyCTA({ onStartQuiz }: { onStartQuiz: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('hero-section');
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 bg-[#0a0a0f]/95 backdrop-blur-sm border-t border-white/10">
      <button
        onClick={() => { track('sticky_cta_click'); onStartQuiz(); }}
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-3.5 rounded-2xl text-sm transition-all shadow-lg shadow-emerald-500/30"
      >
        Diagnóstico gratuito →
      </button>
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-start justify-between gap-4 group"
      >
        <span className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors leading-snug">
          {q}
        </span>
        <ChevronDown className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 pb-5' : 'max-h-0'}`}>
        <p className="text-sm text-zinc-400 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>+{count}{suffix}</span>;
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export function SindicoPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0); // 0..5 = perguntas, 6 = form, 7 = resultado
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [formData, setFormData] = useState({ name: '', whatsapp: '', condo: '', consent: false });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openQuiz = useCallback(() => {
    setQuizOpen(true);
    setQuizStep(0);
    track('quiz_start');
    document.body.style.overflow = 'hidden';
  }, []);

  const closeQuiz = useCallback(() => {
    setQuizOpen(false);
    document.body.style.overflow = '';
  }, []);

  const handleAnswer = (field: keyof QuizAnswers, value: string) => {
    const updated = { ...answers, [field]: value };
    setAnswers(updated);
    track(`quiz_step_${quizStep + 1}`, { answer: value });
    setTimeout(() => setQuizStep(prev => prev + 1), 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setSubmitError('Por favor, autorize o contato para continuar.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');

    // Build quiz notes summary
    const quizSummary = [
      `Perfil: ${answers.profile || '—'}`,
      `Unidades: ${answers.units || '—'}`,
      `Prazo assembleia: ${answers.deadline || '—'}`,
      `Formato: ${answers.format || '—'}`,
      `Principal desafio: ${answers.challenge || '—'}`,
      `Transmissão/votação atual: ${answers.current_usage || '—'}`,
      `Origem: ${CONFIG.LEAD_ORIGIN}`,
      `Data: ${new Date().toLocaleString('pt-BR')}`,
    ].join('\n');

    // Captura UTMs
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source') || CONFIG.LEAD_ORIGIN;

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('clients').insert({
          user_id: CONFIG.SUPABASE_ADMIN_USER_ID,
          name: formData.name,
          company: formData.condo,
          phone: formData.whatsapp,
          whatsapp: formData.whatsapp,
          email: `lead_${Date.now()}@sindico.vencerhub.com`, // placeholder até o email ser coletado
          responsible: formData.name,
          origin: CONFIG.LEAD_ORIGIN,
          segment: 'Mercado Condominial',
          status: 'lead',
          entry_date: new Date().toISOString().split('T')[0],
          estimated_value: 0,
          lifetime_value: 0,
          score_points: 0,
          notes: quizSummary,
          tags: ['sindico-landing', answers.profile?.toLowerCase().replace(/\s/g, '-') || 'lead', utmSource],
        });
        if (error) throw error;
      }
    } catch (err: any) {
      console.error('Erro ao salvar lead:', err);
      // Não bloqueia o fluxo se o Supabase falhar
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setQuizStep(7);
      track('lead_submit');
      track('quiz_complete');
    }
  };

  const buildPersonalizedWhatsApp = () => {
    const msg = `${CONFIG.WHATSAPP_MESSAGE_DEFAULT}

📋 *Dados do meu condomínio:*
• Perfil: ${answers.profile || '—'}
• Unidades: ${answers.units || '—'}
• Prazo: ${answers.deadline || '—'}
• Formato: ${answers.format || '—'}
• Maior desafio: ${answers.challenge || '—'}`;
    track('whatsapp_click');
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  const resultBenefits = getResultBenefits(answers);
  const isUrgent = answers.deadline === 'Nos próximos 30 dias';

  return (
    <>
      {/* ── HEAD META (injected via useEffect for SPA) ─────────────────────── */}
      <title>Assembleia Inteligente para Condomínios | Vencer Hub</title>

      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/8">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {CONFIG.VENCER_LOGO ? (
              <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-8 w-auto" />
            ) : (
              <span className="text-white font-black text-lg tracking-tight">VENCER HUB</span>
            )}
            <div className="hidden sm:block w-px h-5 bg-white/20" />
            <span className="hidden sm:block text-[10px] text-zinc-500 font-medium leading-tight">
              no Ecossistema<br />Click Síndico
            </span>
          </div>

          <button
            onClick={() => { track('hero_cta_click'); openQuiz(); }}
            className="hidden sm:flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black px-4 py-2 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
          >
            Diagnosticar minha assembleia <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            className="sm:hidden text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden px-4 pb-4 bg-[#0a0a0f] border-t border-white/8">
            <button
              onClick={() => { setMobileMenuOpen(false); track('hero_cta_click'); openQuiz(); }}
              className="w-full mt-3 bg-emerald-500 text-black font-black py-3 rounded-xl text-sm"
            >
              Diagnosticar minha assembleia
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section id="hero-section" className="min-h-screen bg-[#0a0a0f] flex items-center pt-16 pb-8 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/3 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Selo */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                Vencer Hub + Ecossistema Click Síndico
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
              Sua próxima assembleia precisa ser{' '}
              <span className="text-emerald-400">profissional.</span>{' '}
              Não improvisada.
            </h1>

            <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-lg">
              Transmissão, operação técnica, votação, gravação e suporte presencial para sua assembleia acontecer com mais participação, organização e transparência.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <button
                onClick={() => { track('hero_cta_click'); openQuiz(); }}
                className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-6 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-emerald-500/25 group"
              >
                Diagnosticar minha próxima assembleia
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-xs text-zinc-500">Leva menos de 2 minutos.</p>
              <span className="text-zinc-700">·</span>
              <button
                onClick={() => { track('diagnostic_cta_click'); openQuiz(); }}
                className="text-xs text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors"
              >
                Quero meu diagnóstico gratuito
              </button>
            </div>
          </div>

          {/* Right: Assembly Visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <AssemblyVisual />
          </div>
        </div>
      </section>

      {/* ── PROVA SOCIAL RÁPIDA ──────────────────────────────────────────────── */}
      <section className="bg-[#0d0d12] border-y border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center mb-10">
            {[
              { value: 40, label: 'Assembleias transmitidas', suffix: '' },
              { value: 500, label: 'Podcasts produzidos', suffix: '' },
            ].map((item) => (
              <div key={item.label} className="col-span-1">
                <p className="text-2xl sm:text-3xl font-black text-emerald-400">
                  <AnimatedNumber target={item.value} suffix={item.suffix} />
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">{item.label}</p>
              </div>
            ))}
            <div className="col-span-1">
              <p className="text-2xl sm:text-3xl font-black text-white">✓</p>
              <p className="text-[11px] text-zinc-500 mt-1">Operação técnica presencial</p>
            </div>
            <div className="col-span-1">
              <p className="text-2xl sm:text-3xl font-black text-white">✓</p>
              <p className="text-[11px] text-zinc-500 mt-1">Experiência audiovisual completa</p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8">
            <p className="text-center text-[10px] font-black uppercase text-zinc-600 tracking-widest mb-6">
              Empresas e ecossistemas que confiam
            </p>
            <div className="flex items-center justify-center gap-10 flex-wrap">
              {/* Placeholder: Crédito Real */}
              <div className="flex flex-col items-center gap-1">
                {CONFIG.CREDITO_REAL_LOGO ? (
                  <img src={CONFIG.CREDITO_REAL_LOGO} alt="Crédito Real" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="h-8 px-4 border border-white/15 rounded-lg flex items-center justify-center">
                    <span className="text-[11px] text-zinc-500 font-bold">[ Logo Crédito Real ]</span>
                  </div>
                )}
              </div>
              {/* Placeholder: Click Síndico */}
              <div className="flex flex-col items-center gap-1">
                {CONFIG.CLICK_SINDICO_LOGO ? (
                  <img src={CONFIG.CLICK_SINDICO_LOGO} alt="Click Síndico" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="h-8 px-4 border border-white/15 rounded-lg flex items-center justify-center">
                    <span className="text-[11px] text-zinc-500 font-bold">[ Logo Click Síndico ]</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DOR ─────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-4">
              Uma assembleia importante demais para depender do improviso.
            </h2>
            <p className="text-zinc-500 text-base max-w-xl mx-auto">
              O síndico já tem decisões suficientes para administrar. Áudio, câmera, transmissão, votação e suporte técnico não deveriam ser mais uma preocupação.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Users, text: 'Moradores não conseguem participar presencialmente.' },
              { icon: Volume2, text: 'Problemas de áudio e transmissão prejudicam a reunião.' },
              { icon: Shield, text: 'O síndico precisa conduzir a assembleia e ainda se preocupar com tecnologia.' },
              { icon: Monitor, text: 'A votação online vira mais uma operação para administrar.' },
              { icon: Video, text: 'Depois da assembleia, faltam registros claros do que aconteceu.' },
              { icon: Zap, text: 'Uma reunião importante para o condomínio acaba dependendo de estrutura improvisada.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 flex items-start gap-4 hover:border-zinc-300 transition-colors">
                <div className="p-2 bg-red-100 rounded-xl shrink-0">
                  <item.icon className="w-4 h-4 text-red-500" />
                </div>
                <p className="text-sm text-zinc-700 leading-snug font-medium">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl px-6 py-3 text-sm font-bold">
              <CheckCircle className="w-4 h-4" />
              A Assembleia Inteligente foi criada para resolver exatamente isso.
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUTO PRINCIPAL ────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0a0f] px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">
              Assembleia Inteligente | Vencer Hub
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Você cuida das decisões. A Vencer cuida da operação.
            </h2>
            <p className="text-zinc-400 text-base max-w-xl mx-auto">
              Uma estrutura completa para assembleias presenciais, híbridas e online, com tecnologia, equipe e suporte do início ao fim.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Camera, label: 'Câmeras', desc: 'Captação profissional da assembleia.' },
              { icon: Mic, label: 'Microfones e Áudio', desc: 'Estrutura para que presenciais e online acompanhem a discussão.' },
              { icon: Wifi, label: 'Transmissão', desc: 'Operação profissional da transmissão da assembleia.' },
              { icon: BarChart3, label: 'Plataforma de Votação', desc: 'Apoio à participação e votação dos condôminos.' },
              { icon: Users, label: 'Equipe Presencial', desc: 'Profissionais acompanhando tecnicamente toda a realização.' },
              { icon: Headphones, label: 'Suporte Técnico', desc: 'O síndico não administra equipamentos durante a reunião.' },
              { icon: Video, label: 'Gravação', desc: 'Registro audiovisual para transparência, documentação e prestação de contas.' },
              { icon: Shield, label: 'Operação Completa', desc: 'Do planejamento ao encerramento, com responsabilidade técnica.' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#111117] border border-white/8 rounded-2xl p-5 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group"
              >
                <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  <item.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-sm font-black text-white mb-2">{item.label}</h3>
                <p className="text-xs text-zinc-500 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARATIVO ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-zinc-950 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-10">
            Assembleia Tradicional{' '}
            <span className="text-zinc-600">×</span>{' '}
            <span className="text-emerald-400">Assembleia Inteligente</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Sem operação */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 opacity-60">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Sem Operação Profissional</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Improviso técnico durante a reunião',
                  'Síndico sobrecarregado com tecnologia',
                  'Dificuldade de participação remota',
                  'Problemas de áudio prejudicam a reunião',
                  'Várias ferramentas desconectadas',
                  'Ausência ou dificuldade de registro',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-zinc-500">
                    <X className="w-4 h-4 text-red-500/60 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Assembleia Inteligente */}
            <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-6 shadow-xl shadow-emerald-500/10 relative">
              <div className="absolute -top-3 left-6">
                <span className="bg-emerald-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Assembleia Inteligente
                </span>
              </div>
              <div className="flex items-center gap-2 mb-5 pt-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest">Com Operação Profissional</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Equipe responsável pela operação técnica',
                  'Transmissão estruturada e profissional',
                  'Câmeras e áudio de qualidade',
                  'Participação híbrida facilitada',
                  'Plataforma de votação integrada',
                  'Suporte técnico do início ao fim',
                  'Gravação para registro e transparência',
                  'Experiência significativamente mais profissional',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-white">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 text-center mb-12">
            Da preparação ao último voto.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Diagnóstico', desc: 'Entendemos o condomínio, o formato da assembleia, o número de unidades e a estrutura necessária.' },
              { num: '02', title: 'Planejamento', desc: 'Organizamos equipamentos, transmissão, votação e operação técnica com antecedência.' },
              { num: '03', title: 'Assembleia', desc: 'Nossa equipe assume a operação enquanto o síndico conduz as decisões.' },
              { num: '04', title: 'Registro', desc: 'A assembleia pode ser gravada, gerando registro audiovisual para consulta, transparência e prestação de contas.' },
            ].map((step, idx) => (
              <div key={step.num} className="relative">
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-emerald-500/50 to-transparent -translate-y-1/2 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
                    <span className="text-sm font-black text-emerald-600">{step.num}</span>
                  </div>
                  <h3 className="text-sm font-black text-zinc-900 mb-2">{step.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFERTA EXCLUSIVA ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0a0f] px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
              Exclusivo: Ecossistema Click Síndico
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Ganhe um diagnóstico gratuito da sua próxima assembleia.
          </h2>

          <p className="text-zinc-400 mb-8 max-w-lg mx-auto text-base">
            Conte como funciona seu condomínio e nossa equipe analisa qual estrutura faz sentido para a sua próxima assembleia.
          </p>

          <button
            onClick={() => { track('diagnostic_cta_click'); openQuiz(); }}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 py-4 rounded-2xl text-base transition-all shadow-xl shadow-emerald-500/30 group"
          >
            Quero meu diagnóstico gratuito
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* ── DEPOIMENTO ───────────────────────────────────────────────────────── */}
      <section className="py-20 bg-zinc-950 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-black text-white mb-8">
            Quem já viveu uma operação Vencer conta.
          </h2>

          {/* Video player placeholder */}
          <div className="relative bg-[#111117] border border-white/10 rounded-2xl overflow-hidden aspect-video mb-6">
            {CONFIG.TESTIMONIAL_VIDEO ? (
              <iframe
                src={CONFIG.TESTIMONIAL_VIDEO}
                className="w-full h-full"
                allowFullScreen
                title="Depoimento Vencer Hub"
                loading="lazy"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <Play className="w-7 h-7 text-emerald-400 ml-1" />
                </div>
                <p className="text-zinc-500 text-sm font-semibold">[ Inserir vídeo de depoimento ]</p>
                <p className="text-zinc-600 text-xs">Configure TESTIMONIAL_VIDEO em src/pages/sindico/config.ts</p>
              </div>
            )}
          </div>

          <p className="text-zinc-400 text-sm font-semibold italic">
            "Mais estrutura. Menos improviso."
          </p>
        </div>
      </section>

      {/* ── NÚMEROS ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0a0f] px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <p className="text-5xl font-black text-emerald-400">
                <AnimatedNumber target={40} />
              </p>
              <p className="text-sm text-white font-semibold">Assembleias transmitidas</p>
              <p className="text-xs text-zinc-500">Operação técnica profissional</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-black text-emerald-400">
                <AnimatedNumber target={500} />
              </p>
              <p className="text-sm text-white font-semibold">Podcasts produzidos</p>
              <p className="text-xs text-zinc-500">Experiência em produção audiovisual</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-black text-white">Presencial</p>
              <p className="text-sm text-white font-semibold">Equipe técnica especializada</p>
              <p className="text-xs text-zinc-500">Profissionais no local, do início ao fim</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTEÚDO PARA CONDOMÍNIOS ────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-3">
                Condomínio em Foco
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-4">
                Seu condomínio também precisa saber comunicar.
              </h2>
              <p className="text-zinc-500 text-base mb-6">
                Planejamento e produção de conteúdo profissional para transformar informações importantes em comunicação que os moradores realmente entendem.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  'Planejamento de conteúdo',
                  'Roteiros',
                  'Gravação',
                  'Edição',
                  'Vídeos e Reels',
                  'Comunicados audiovisuais',
                  'Entrevistas',
                  'Cobertura de eventos',
                  'Prestação de contas em vídeo',
                  'Podcast',
                  'Conteúdo com o síndico',
                ].map((item) => (
                  <span key={item} className="text-xs font-medium bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full border border-zinc-200">
                    {item}
                  </span>
                ))}
              </div>

              <p className="text-zinc-600 text-sm italic mb-6 border-l-2 border-emerald-400 pl-4">
                "Da assembleia à comunicação do dia a dia, a Vencer ajuda o condomínio a transformar informação em conteúdo."
              </p>

              <button
                onClick={() => {
                  track('content_solution_click');
                  window.open(buildWhatsAppUrl('Olá! Quero conhecer as soluções de conteúdo para condomínios da Vencer Hub.'), '_blank');
                }}
                className="inline-flex items-center gap-2 border border-zinc-300 hover:border-emerald-500 text-zinc-700 hover:text-emerald-600 text-sm font-bold px-5 py-3 rounded-xl transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Quero conhecer as soluções de conteúdo
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6">
                <Building2 className="w-8 h-8 text-emerald-500 mb-3" />
                <h3 className="text-sm font-black text-zinc-900 mb-2">Da porta ao condomínio inteiro</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Comunicação que vai além das circulares. Conteúdo que os moradores assistem, entendem e compartilham.
                </p>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6">
                <Globe className="w-8 h-8 text-emerald-500 mb-3" />
                <h3 className="text-sm font-black text-zinc-900 mb-2">Presença digital do condomínio</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Reels, vídeos informativos e cobertura de eventos transformam a comunicação condominial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0a0f] px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-white text-center mb-10">Perguntas frequentes</h2>

          <div className="bg-[#111117] border border-white/8 rounded-2xl px-6 divide-y divide-white/8">
            {[
              {
                q: 'O que é uma Assembleia Inteligente?',
                a: 'É uma solução da Vencer Hub que oferece operação técnica completa para assembleias de condomínios: câmeras, microfones, transmissão, apoio à votação, equipe presencial e gravação. O objetivo é que o síndico foque nas decisões, enquanto a Vencer Hub cuida da tecnologia e da operação.',
              },
              {
                q: 'Vocês fazem assembleias presenciais, híbridas e online?',
                a: 'Sim. A estrutura é adaptada conforme o formato da assembleia. Atendemos reuniões presenciais com suporte técnico, híbridas com transmissão profissional, e apoiamos assembleias com participação online.',
              },
              {
                q: 'A Vencer leva os equipamentos?',
                a: 'Sim. A estrutura técnica — câmeras, microfones, computadores e equipamentos de transmissão — é levada e operada pela equipe Vencer Hub durante a assembleia.',
              },
              {
                q: 'Existe equipe durante toda a assembleia?',
                a: 'Sim. Profissionais da Vencer Hub ficam presentes durante toda a realização da assembleia, responsáveis pela operação técnica.',
              },
              {
                q: 'A assembleia pode ser gravada?',
                a: 'Sim. A gravação é um dos recursos disponíveis na Assembleia Inteligente. Ela pode ser utilizada para registro, consulta e apoio à prestação de contas. A necessidade de registros, atas e procedimentos formais deve ser avaliada conforme as regras aplicáveis ao condomínio e orientação jurídica pertinente.',
              },
              {
                q: 'Vocês oferecem votação online?',
                a: 'Oferecemos apoio à participação e votação dos condôminos durante a assembleia. A solução específica é definida no planejamento conforme as necessidades do condomínio.',
              },
              {
                q: 'É possível transmitir para moradores que não estão presencialmente?',
                a: 'Sim. A transmissão para participantes remotos é um dos recursos da Assembleia Inteligente, permitindo participação de condôminos independentemente de onde estejam.',
              },
              {
                q: 'Como solicitar um orçamento?',
                a: 'Faça o diagnóstico gratuito nesta página e nossa equipe entra em contato para entender seu condomínio e apresentar a estrutura mais adequada.',
              },
              {
                q: 'Vocês atendem condomínios de diferentes tamanhos?',
                a: 'Sim. A estrutura é dimensionada conforme o número de unidades, o formato da assembleia e as necessidades específicas de cada condomínio.',
              },
            ].map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-emerald-950 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 to-[#0a0a0f] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Sua próxima assembleia não precisa ser mais uma operação improvisada.
          </h2>
          <p className="text-emerald-200/70 mb-8 text-base">
            Descubra a estrutura ideal para o seu condomínio.
          </p>
          <button
            onClick={() => { track('diagnostic_cta_click'); openQuiz(); }}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 py-4 rounded-2xl text-lg transition-all shadow-2xl shadow-emerald-500/30 group"
          >
            Fazer diagnóstico gratuito
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-emerald-200/40 text-sm mt-4">Sem compromisso.</p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="bg-[#0a0a0f] border-t border-white/5 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 mb-8">
            <div>
              {CONFIG.VENCER_LOGO ? (
                <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-8 w-auto mb-2 opacity-80" />
              ) : (
                <span className="text-white font-black text-lg">VENCER HUB</span>
              )}
              <p className="text-xs text-zinc-500 mt-1">
                Soluções audiovisuais e tecnológicas para o mercado condominial.
              </p>
              <p className="text-[10px] text-zinc-600 mt-1 flex items-center gap-1">
                <Building2 className="w-3 h-3" /> Presente no Ecossistema Click Síndico
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <a
                href="#politica"
                className="text-zinc-500 hover:text-zinc-300 transition-colors"
                onClick={(e) => { e.preventDefault(); document.getElementById('privacy-modal')?.classList.remove('hidden'); }}
              >
                Política de Privacidade
              </a>
              <a
                href={CONFIG.MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 hover:text-zinc-400 transition-colors"
                onClick={() => track('main_site_click')}
              >
                vencerhub.com.br
              </a>
              {CONFIG.INSTAGRAM_URL && (
                <a
                  href={CONFIG.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-pink-400 transition-colors"
                >
                  Instagram
                </a>
              )}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-emerald-400 transition-colors"
                onClick={() => track('whatsapp_click')}
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 text-center">
            <p className="text-[10px] text-zinc-700">
              © {new Date().getFullYear()} Vencer Hub — Landing Page: sindico.vencerhub.com
            </p>
          </div>
        </div>
      </footer>

      {/* ── POLÍTICA DE PRIVACIDADE MODAL ────────────────────────────────────── */}
      <div id="privacy-modal" className="hidden fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) document.getElementById('privacy-modal')?.classList.add('hidden'); }}>
        <div className="bg-[#111117] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-black text-white uppercase tracking-widest">Política de Privacidade</h2>
            <button onClick={() => document.getElementById('privacy-modal')?.classList.add('hidden')} className="text-zinc-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4 text-xs text-zinc-400 leading-relaxed">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-amber-400 text-[10px]">
              ⚠️ DOCUMENTO DE REVISÃO OBRIGATÓRIA ANTES DA PUBLICAÇÃO. Substituir os placeholders marcados com [].
            </div>
            <p className="text-zinc-300 font-bold">1. Dados coletados</p>
            <p>Nesta landing page coletamos: nome completo, número de WhatsApp, nome do condomínio e respostas ao questionário de diagnóstico. Esses dados são fornecidos voluntariamente pelo visitante.</p>

            <p className="text-zinc-300 font-bold">2. Finalidade</p>
            <p>Os dados são utilizados exclusivamente para atendimento do diagnóstico solicitado e para contato comercial relacionado à solicitação de serviços da Vencer Hub, conforme autorização expressa do titular.</p>

            <p className="text-zinc-300 font-bold">3. Analytics e cookies</p>
            <p>Esta página pode utilizar ferramentas de análise de acesso (como Google Analytics e Meta Pixel) para entendimento do comportamento de navegação dos visitantes. Esses dados são coletados de forma agregada e anônima.</p>

            <p className="text-zinc-300 font-bold">4. Compartilhamento</p>
            <p>Os dados não são vendidos ou compartilhados com terceiros, exceto para plataformas de comunicação utilizadas no atendimento (como WhatsApp).</p>

            <p className="text-zinc-300 font-bold">5. Seus direitos</p>
            <p>O titular pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo canal: <span className="text-emerald-400">[INSERIR E-MAIL DE PRIVACIDADE]</span>.</p>

            <p className="text-zinc-300 font-bold">6. Responsável</p>
            <p>Vencer Hub — <span className="text-emerald-400">[INSERIR CNPJ, ENDEREÇO E RESPONSÁVEL PELO TRATAMENTO DE DADOS]</span>.</p>

            <p className="text-[10px] text-zinc-600 border-t border-white/5 pt-4">
              Este documento é uma versão preliminar e deve ser revisado por profissional habilitado antes da publicação definitiva.
            </p>
          </div>
        </div>
      </div>

      {/* ── QUIZ MODAL ───────────────────────────────────────────────────────── */}
      {quizOpen && (
        <div className="fixed inset-0 z-50 bg-[#0a0a0f] flex flex-col">
          {/* Quiz Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/8 shrink-0">
            <div className="flex items-center gap-3">
              {CONFIG.VENCER_LOGO && (
                <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-6 w-auto opacity-70" />
              )}
              <span className="text-xs text-zinc-500">Diagnóstico gratuito</span>
            </div>
            <button onClick={closeQuiz} className="text-zinc-500 hover:text-white p-2 rounded-xl hover:bg-white/5 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress bar */}
          {quizStep < 7 && (
            <div className="h-1 bg-white/5 shrink-0">
              <div
                className="h-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${quizStep <= 5 ? ((quizStep) / 7) * 100 : quizStep === 6 ? 85 : 100}%` }}
              />
            </div>
          )}

          <div className="flex-1 overflow-y-auto flex items-center justify-center p-4">
            {/* Perguntas do Quiz */}
            {quizStep < QUIZ_STEPS.length && (
              <div className="w-full max-w-md animate-fade-in">
                <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-4 text-center">
                  {quizStep + 1} de {QUIZ_STEPS.length}
                </p>
                <h2 className="text-xl sm:text-2xl font-black text-white text-center mb-8 leading-tight">
                  {QUIZ_STEPS[quizStep].question}
                </h2>
                <div className="space-y-3">
                  {QUIZ_STEPS[quizStep].options.map((option) => {
                    const field = QUIZ_STEPS[quizStep].id as keyof QuizAnswers;
                    const selected = answers[field] === option;
                    return (
                      <button
                        key={option}
                        onClick={() => handleAnswer(field, option)}
                        className={`w-full text-left px-5 py-4 rounded-2xl border text-sm font-semibold transition-all ${
                          selected
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                            : 'bg-[#111117] border-white/10 text-zinc-300 hover:border-emerald-500/50 hover:bg-emerald-500/5'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selected ? 'border-emerald-400 bg-emerald-400' : 'border-zinc-600'}`}>
                            {selected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                          </div>
                          {option}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {quizStep > 0 && (
                  <button
                    onClick={() => setQuizStep(prev => prev - 1)}
                    className="mt-6 w-full text-center text-xs text-zinc-600 hover:text-zinc-400 transition-colors py-2"
                  >
                    ← Voltar
                  </button>
                )}
              </div>
            )}

            {/* Transição antes do formulário */}
            {quizStep === QUIZ_STEPS.length && (() => {
              setTimeout(() => setQuizStep(6), 2000);
              return (
                <div className="text-center animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-2">Seu diagnóstico está quase pronto.</h2>
                  <p className="text-zinc-400 text-sm">Só precisamos de alguns dados para finalizar...</p>
                </div>
              );
            })()}

            {/* Formulário de captura */}
            {quizStep === 6 && (
              <div className="w-full max-w-md animate-fade-in">
                <h2 className="text-xl font-black text-white text-center mb-2">
                  Vamos entender sua próxima assembleia?
                </h2>
                <p className="text-zinc-400 text-sm text-center mb-8">
                  Informe seus dados para receber o diagnóstico personalizado.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-zinc-400 mb-1.5 block">
                      Nome completo *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Seu nome"
                      className="w-full bg-[#111117] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 placeholder-zinc-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-400 mb-1.5 block">
                      WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.whatsapp}
                      onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="(51) 99999-9999"
                      className="w-full bg-[#111117] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 placeholder-zinc-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-400 mb-1.5 block">
                      Nome do condomínio *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.condo}
                      onChange={e => setFormData({ ...formData, condo: e.target.value })}
                      placeholder="Ex: Condomínio Parque das Flores"
                      className="w-full bg-[#111117] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 placeholder-zinc-600"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 accent-emerald-500"
                    />
                    <span className="text-xs text-zinc-400 leading-relaxed">
                      Autorizo a Vencer Hub a entrar em contato comigo sobre este diagnóstico e soluções relacionadas à minha solicitação.{' '}
                      <button
                        type="button"
                        onClick={() => document.getElementById('privacy-modal')?.classList.remove('hidden')}
                        className="text-emerald-400 underline hover:text-emerald-300"
                      >
                        Política de Privacidade
                      </button>
                    </span>
                  </label>

                  {submitError && (
                    <p className="text-red-400 text-xs">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-black font-black py-4 rounded-2xl text-sm transition-all shadow-lg shadow-emerald-500/20"
                  >
                    {submitting ? 'Enviando...' : 'Ver meu diagnóstico →'}
                  </button>
                </form>

                <button
                  onClick={() => setQuizStep(QUIZ_STEPS.length - 1)}
                  className="mt-4 w-full text-center text-xs text-zinc-600 hover:text-zinc-400 transition-colors py-2"
                >
                  ← Voltar às perguntas
                </button>
              </div>
            )}

            {/* Resultado */}
            {quizStep === 7 && (
              <div className="w-full max-w-md animate-fade-in text-center">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
                  <ThumbsUp className="w-8 h-8 text-emerald-400" />
                </div>

                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">
                  Diagnóstico inicial concluído
                </p>
                <h2 className="text-xl font-black text-white mb-4">
                  Olá, {formData.name.split(' ')[0]}!
                </h2>
                <p className="text-zinc-400 text-sm mb-8">
                  Com base nas suas respostas, uma operação de Assembleia Inteligente pode ajudar seu condomínio principalmente em:
                </p>

                <div className="space-y-3 mb-8 text-left">
                  {resultBenefits.map((benefit) => (
                    <div key={benefit.title} className="bg-[#111117] border border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-white">{benefit.title}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {isUrgent && (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 mb-6 text-left">
                    <p className="text-xs font-bold text-amber-400 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Sua assembleia está próxima.
                    </p>
                    <p className="text-xs text-amber-300/70 mt-1">
                      Vale conversar com nossa equipe para avaliar disponibilidade e estrutura.
                    </p>
                  </div>
                )}

                <button
                  onClick={buildPersonalizedWhatsApp}
                  className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black py-4 rounded-2xl text-sm transition-all shadow-xl shadow-emerald-500/25 group mb-4"
                >
                  <MessageCircle className="w-5 h-5" />
                  Falar com a Vencer Hub no WhatsApp
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={closeQuiz}
                  className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors py-2"
                >
                  Fechar e explorar a página
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── STICKY CTA (mobile) ──────────────────────────────────────────────── */}
      <StickyCTA onStartQuiz={openQuiz} />
    </>
  );
}

// ─── Assembly Visual SVG ──────────────────────────────────────────────────────
function AssemblyVisual() {
  return (
    <div className="relative w-[420px] h-[340px]">
      {/* Main screen / stage */}
      <div className="absolute inset-0 rounded-3xl bg-[#111117] border border-white/10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600" />

        {/* "Live" indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 rounded-full px-2.5 py-1">
          <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
          <span className="text-[9px] font-black text-red-400 uppercase tracking-widest">Ao vivo</span>
        </div>

        {/* Viewer count */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/40 rounded-full px-2.5 py-1">
          <Users className="w-3 h-3 text-zinc-400" />
          <span className="text-[9px] text-zinc-400 font-bold">127 online</span>
        </div>

        {/* Main presenter area */}
        <div className="absolute top-14 left-4 right-4 bottom-20 rounded-2xl bg-[#0d0d12] border border-white/8 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent" />
          <div className="text-center z-10">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-2">
              <span className="text-emerald-400 text-xs font-black">S</span>
            </div>
            <p className="text-[10px] text-zinc-400 font-semibold">Síndico</p>
            <p className="text-[9px] text-zinc-600">Conduzindo a assembleia</p>
          </div>
          {/* Camera icon overlay */}
          <Camera className="absolute bottom-3 right-3 w-4 h-4 text-zinc-700" />
        </div>

        {/* Bottom participants strip */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2">
          {['M', 'A', 'R', 'J'].map((initial, idx) => (
            <div
              key={idx}
              className="w-8 h-8 rounded-xl bg-[#0d0d12] border border-white/10 flex items-center justify-center flex-shrink-0"
            >
              <span className="text-[9px] font-black text-zinc-400">{initial}</span>
            </div>
          ))}
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-[9px] font-black text-emerald-400">+98</span>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -top-3 -right-4 bg-[#111117] border border-emerald-500/30 rounded-2xl px-3 py-2 shadow-xl">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-emerald-400">Transmissão ativa</span>
        </div>
      </div>

      <div className="absolute -bottom-3 -left-4 bg-[#111117] border border-white/10 rounded-2xl px-3 py-2 shadow-xl">
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[10px] font-bold text-zinc-300">Votação em andamento</span>
        </div>
      </div>

      <div className="absolute top-1/2 -right-10 -translate-y-1/2 bg-[#111117] border border-white/10 rounded-2xl p-2.5 shadow-xl">
        <Mic className="w-4 h-4 text-emerald-400" />
      </div>
    </div>
  );
}
