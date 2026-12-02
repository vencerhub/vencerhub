import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera, Mic, Monitor, Video, Users, Shield, CheckCircle, Wifi,
  ArrowRight, MessageCircle, Star, Clock, X, Menu,
  ChevronDown, Zap, AlertTriangle, Radio, Building2, Building,
  Home, Briefcase, FileText, Calendar, Globe, Compass,
  User, CheckCircle2, ShieldCheck, Film, CheckSquare, Sparkles,
  HelpCircle, UserX, WifiOff, ShieldAlert, FileQuestion, Eye,
  VolumeX, MonitorOff, AlertOctagon, UserMinus, XCircle, Award,
  Quote, UserCheck, Layers, CalendarDays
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
}

// ─── Quiz Steps ───────────────────────────────────────────────────────────────
const QUIZ_STEPS = [
  {
    id: 'profile',
    icon: User,
    question: 'Qual é o seu perfil?',
    options: [
      { label: 'Síndico morador', icon: Home },
      { label: 'Síndico profissional', icon: Briefcase },
      { label: 'Administradora', icon: Building2 },
      { label: 'Assessor condominial', icon: FileText },
    ],
  },
  {
    id: 'units',
    icon: Building,
    question: 'Quantas unidades tem o seu condomínio?',
    options: [
      { label: 'Até 50 unidades', icon: Home },
      { label: '51 a 100 unidades', icon: Building2 },
      { label: '101 a 200 unidades', icon: Building },
      { label: 'Mais de 200 unidades', icon: Layers },
    ],
  },
  {
    id: 'deadline',
    icon: Calendar,
    question: 'Quando é sua próxima assembleia?',
    options: [
      { label: 'Nos próximos 30 dias', icon: Zap },
      { label: 'Entre 30 e 60 dias', icon: Clock },
      { label: 'Entre 60 e 90 dias', icon: CalendarDays },
      { label: 'Ainda estou planejando', icon: HelpCircle },
    ],
  },
  {
    id: 'format',
    icon: Radio,
    question: 'Como você pretende fazer essa assembleia?',
    options: [
      { label: 'Presencial', icon: Users },
      { label: 'Híbrida (presencial + online)', icon: Monitor },
      { label: '100% online', icon: Globe },
      { label: 'Ainda não decidi', icon: Compass },
    ],
  },
  {
    id: 'challenge',
    icon: AlertTriangle,
    question: 'Qual é sua maior dor nessa assembleia?',
    options: [
      { label: 'Poucos moradores participam', icon: UserX },
      { label: 'Medo de problema técnico na hora', icon: WifiOff },
      { label: 'Preciso operar tudo sozinho', icon: ShieldAlert },
      { label: 'Votação e registro bagunçado', icon: FileQuestion },
      { label: 'Quero mais transparência', icon: Eye },
    ],
  },
];

// ─── Result logic ─────────────────────────────────────────────────────────────
function getResult(answers: QuizAnswers) {
  const isUrgent = answers.deadline === 'Nos próximos 30 dias';
  const challenge = answers.challenge || '';

  const solutions: { icon: React.ElementType; title: string; desc: string }[] = [];

  if (challenge.includes('poucos') || challenge.includes('participam')) {
    solutions.push({ icon: Radio, title: 'Transmissão profissional', desc: 'Moradores que não podem ir participam de qualquer lugar, sem se perder.' });
    solutions.push({ icon: CheckSquare, title: 'Votação facilitada', desc: 'Presenciais e remotos votam com simplicidade, sem confusão.' });
  } else if (challenge.includes('técnico') || challenge.includes('problema')) {
    solutions.push({ icon: Video, title: 'Equipe técnica presencial', desc: 'Nossa equipe cuida de tudo: câmera, áudio, transmissão. Você não precisa se preocupar.' });
    solutions.push({ icon: Mic, title: 'Áudio e vídeo profissional', desc: 'Todo mundo ouve e enxerga sem chiado, tela preta ou problemas de conexão.' });
  } else if (challenge.includes('sozinho') || challenge.includes('operar')) {
    solutions.push({ icon: Users, title: 'A Vencer assume a operação', desc: 'Você conduz as decisões. A Vencer cuida da tecnologia do início ao fim.' });
    solutions.push({ icon: ShieldCheck, title: 'Suporte técnico total', desc: 'Se algo der errado, temos plano B. Você foca no que importa.' });
  } else if (challenge.includes('Votação') || challenge.includes('registro')) {
    solutions.push({ icon: CheckSquare, title: 'Votação organizada', desc: 'Registro claro de cada voto, com precisão e transparência.' });
    solutions.push({ icon: Film, title: 'Gravação da assembleia', desc: 'Tudo gravado em alta definição para consulta, ata e transparência.' });
  } else {
    solutions.push({ icon: Video, title: 'Operação técnica completa', desc: 'Câmeras, áudio e transmissão operados por profissionais.' });
    solutions.push({ icon: Users, title: 'Equipe dedicada', desc: 'Profissionais presentes durante toda a assembleia.' });
    solutions.push({ icon: Film, title: 'Gravação e registro', desc: 'Transparência e documentação para prestação de contas.' });
  }

  return { solutions: solutions.slice(0, 3), isUrgent };
}

// ─── Scroll-triggered animation hook ─────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView();
  const done = useRef(false);
  useEffect(() => {
    if (!inView || done.current) return;
    done.current = true;
    let n = 0;
    const step = target / 35;
    const t = setInterval(() => {
      n += step;
      if (n >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(n));
    }, 28);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Pain Card ────────────────────────────────────────────────────────────────
function PainCard({ icon: Icon, text, sub }: { icon: React.ElementType; text: string; sub: string }) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200/60 flex items-center justify-center text-red-500 shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-sm font-bold text-zinc-800 leading-snug">{text}</p>
      <p className="text-xs text-zinc-500 leading-relaxed">{sub}</p>
    </div>
  );
}

// ─── Step Visual ─────────────────────────────────────────────────────────────
function StepCard({ n, icon: Icon, title, desc }: { n: string; icon: React.ElementType; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="shrink-0 w-11 h-11 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-0.5">Etapa {n}</p>
        <p className="text-sm font-black text-zinc-900 mb-1">{title}</p>
        <p className="text-xs text-zinc-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen(!open)} className="w-full text-left border-b border-zinc-100 py-4 group">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-bold text-zinc-800 group-hover:text-emerald-700 transition-colors leading-snug">{q}</span>
        <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 mt-0.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </div>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48 mt-2' : 'max-h-0'}`}>
        <p className="text-sm text-zinc-500 leading-relaxed">{a}</p>
      </div>
    </button>
  );
}

// ─── Assembly SVG Illustration ────────────────────────────────────────────────
function AssemblyIllustration() {
  return (
    <div className="relative w-full max-w-[340px] mx-auto">
      {/* Main screen */}
      <div className="relative bg-zinc-900 rounded-3xl overflow-hidden border-4 border-zinc-800 shadow-2xl aspect-[4/3]">
        {/* Green top bar */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-zinc-800 flex items-center px-3 gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          {/* LIVE badge */}
          <div className="ml-auto flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 rounded-full px-2 py-0.5">
            <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
            <span className="text-[9px] font-black text-red-400 uppercase tracking-wider">Ao vivo</span>
          </div>
        </div>

        {/* Main presenter area */}
        <div className="absolute top-10 left-3 right-3 bottom-14 rounded-xl bg-zinc-800/60 border border-white/5 flex items-center justify-center">
          {/* Speaker avatar */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center text-emerald-400">
              <User className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-white">Síndico</p>
              <p className="text-[9px] text-zinc-400">Conduzindo a pauta</p>
            </div>
          </div>
          {/* Mic indicator */}
          <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500/20 border border-emerald-500/40 rounded-lg flex items-center justify-center text-emerald-400">
            <Mic className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Bottom participants */}
        <div className="absolute bottom-2 left-3 right-3 h-10 flex items-center gap-1.5">
          {[Users, CheckCircle2, Home, FileText].map((IconComp, i) => (
            <div key={i} className="w-8 h-8 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-400">
              <IconComp className="w-3.5 h-3.5" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center ml-auto">
            <span className="text-[9px] font-black text-emerald-400">+97</span>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -top-4 -right-4 bg-white shadow-xl border border-emerald-100 rounded-2xl px-3 py-2 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
        <div>
          <p className="text-[9px] font-black text-zinc-800">Votação aprovada</p>
          <p className="text-[8px] text-zinc-500">32 votos computados</p>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 bg-white shadow-xl border border-zinc-100 rounded-2xl px-3 py-2 flex items-center gap-2">
        <Video className="w-4 h-4 text-emerald-600 shrink-0" />
        <div>
          <p className="text-[9px] font-black text-zinc-800">Gravando</p>
          <p className="text-[8px] text-zinc-500">para registro e ata</p>
        </div>
      </div>
    </div>
  );
}

// ─── Chaos Illustration ───────────────────────────────────────────────────────
function ChaosIllustration() {
  return (
    <div className="relative w-full max-w-[300px] mx-auto">
      <div className="bg-zinc-50 border-2 border-dashed border-zinc-300 rounded-3xl p-6 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-red-100 border border-red-200 flex items-center justify-center text-red-600">
          <AlertOctagon className="w-6 h-6" />
        </div>
        <div className="space-y-2 w-full">
          {[
            { icon: VolumeX, text: '"Alguém me ouvindo?"', color: 'bg-red-50 border-red-200 text-red-700' },
            { icon: MonitorOff, text: '"Câmera parou de funcionar"', color: 'bg-orange-50 border-orange-200 text-orange-700' },
            { icon: AlertTriangle, text: 'Síndico fazendo tudo sozinho', color: 'bg-red-50 border-red-200 text-red-700' },
            { icon: UserMinus, text: 'Moradores ausentes', color: 'bg-zinc-100 border-zinc-200 text-zinc-600' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-2 text-xs font-semibold border rounded-xl px-3 py-2 ${item.color}`}>
              <item.icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-400 text-center italic">Assembleia sem operação profissional</p>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export function SindicoPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Quiz state: 0-4 = perguntas, 5 = form de captura, 6 = resultado
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', whatsapp: '', condo: '', consent: false });
  const [submitting, setSubmitting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openQuiz = useCallback(() => {
    setQuizOpen(true);
    setQuizStep(0);
    setAnswers({});
    setSelected(null);
    setFormData({ name: '', whatsapp: '', condo: '', consent: false });
    track('quiz_start');
    document.body.style.overflow = 'hidden';
  }, []);

  const closeQuiz = useCallback(() => {
    setQuizOpen(false);
    document.body.style.overflow = '';
  }, []);

  const handleAnswer = (option: string) => {
    setSelected(option);
    const field = QUIZ_STEPS[quizStep].id as keyof QuizAnswers;
    const updated = { ...answers, [field]: option };
    setAnswers(updated);
    track(`quiz_step_${quizStep + 1}`, { answer: option });

    setTimeout(() => {
      setSelected(null);
      if (quizStep < QUIZ_STEPS.length - 1) {
        setQuizStep(prev => prev + 1);
      } else {
        // Última pergunta -> vai para o formulário
        setQuizStep(QUIZ_STEPS.length); // = 5 → form
      }
    }, 320);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    setSubmitting(true);

    const quizSummary = [
      `Perfil: ${answers.profile || '—'}`,
      `Unidades: ${answers.units || '—'}`,
      `Prazo: ${answers.deadline || '—'}`,
      `Formato: ${answers.format || '—'}`,
      `Maior dor: ${answers.challenge || '—'}`,
      `Origem: ${CONFIG.LEAD_ORIGIN}`,
      `Data: ${new Date().toLocaleString('pt-BR')}`,
    ].join('\n');

    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.from('clients').insert({
          user_id: CONFIG.SUPABASE_ADMIN_USER_ID,
          name: formData.name,
          company: formData.condo,
          phone: formData.whatsapp,
          whatsapp: formData.whatsapp,
          email: `lead_${Date.now()}@sindico.vencerhub.com`,
          responsible: formData.name,
          origin: CONFIG.LEAD_ORIGIN,
          segment: 'Mercado Condominial',
          status: 'lead',
          entry_date: new Date().toISOString().split('T')[0],
          estimated_value: 0,
          lifetime_value: 0,
          score_points: 0,
          notes: quizSummary,
          tags: ['sindico-landing', 'quiz', answers.profile?.toLowerCase().replace(/\s/g, '-') || 'lead'],
        });
      }
    } catch (err) {
      console.error('Erro ao salvar lead:', err);
    } finally {
      setSubmitting(false);
      setQuizStep(QUIZ_STEPS.length + 1); // = 6 → resultado
      track('lead_submit');
    }
  };

  const result = getResult(answers);
  const isForm = quizStep === QUIZ_STEPS.length;
  const isResult = quizStep === QUIZ_STEPS.length + 1;
  const progress = isResult ? 100 : isForm ? 90 : Math.round(((quizStep) / QUIZ_STEPS.length) * 80);

  const buildWhatsApp = () => {
    const msg = `Olá! Acabei de fazer o diagnóstico da Assembleia Inteligente.

*Meu perfil:*
• Perfil: ${answers.profile || '—'}
• Condomínio: ${formData.condo} (${answers.units || '—'})
• Próxima assembleia: ${answers.deadline || '—'}
• Formato: ${answers.format || '—'}
• Maior desafio: ${answers.challenge || '—'}

Gostaria de entender melhor como vocês podem ajudar!`;
    track('whatsapp_click');
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <>
      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#061811]/90 backdrop-blur-xl border-b border-emerald-500/20 shadow-lg shadow-black/40">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {CONFIG.VENCER_LOGO
              ? <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-8 w-auto" />
              : <span className="font-black text-white text-base tracking-tight">VENCER HUB</span>
            }
            <span className="hidden sm:block text-[10px] text-zinc-400 border-l border-emerald-500/30 pl-3 leading-tight">
              no Ecossistema<br />Click Síndico
            </span>
          </div>
          <button
            onClick={() => { track('header_cta'); openQuiz(); }}
            className="hidden sm:flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black px-4 py-2 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
          >
            Diagnóstico gratuito <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button className="sm:hidden p-1.5 text-zinc-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="sm:hidden px-4 pb-4 bg-[#061811] border-t border-emerald-500/20 shadow-2xl">
            <button onClick={() => { setMobileMenuOpen(false); openQuiz(); }}
              className="w-full mt-3 bg-emerald-500 text-black font-black py-3.5 rounded-xl text-sm shadow-lg shadow-emerald-500/20">
              Diagnóstico gratuito →
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section id="hero" className="min-h-screen bg-gradient-to-br from-emerald-950 via-zinc-950 to-[#0a0a0f] flex items-center pt-28 sm:pt-32 pb-16 px-4 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 right-0 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            {/* Context tag */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-3 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                Ecossistema Click Síndico · Porto Alegre
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white leading-[1.2] mb-5">
              Você tem muita coisa<br />
              pra decidir na assembleia.<br />
              <span className="text-emerald-400">Câmera e áudio não deveriam ser uma delas.</span>
            </h1>

            <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-md">
              A Vencer Hub assume a operação técnica — transmissão, câmeras, votação, gravação — para que você foque só no que importa: conduzir a reunião.
            </p>

            {/* Quick stats */}
            <div className="flex items-center gap-5 mb-8">
              <div>
                <p className="text-2xl font-black text-white"><Counter target={40} />+</p>
                <p className="text-[11px] text-zinc-500">assembleias operadas</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <p className="text-2xl font-black text-emerald-400">100%</p>
                <p className="text-[11px] text-zinc-500">sem imprevisto técnico</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <p className="text-2xl font-black text-white">0</p>
                <p className="text-[11px] text-zinc-500">preocupação pro síndico</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => { track('hero_primary_cta'); openQuiz(); }}
                className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-6 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-emerald-500/25 group"
              >
                Fazer diagnóstico gratuito
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('hero_whatsapp_cta')}
                className="flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white font-bold px-6 py-4 rounded-2xl text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
              </a>
            </div>
            <p className="text-xs text-zinc-600 mt-3">Leva 1 minuto · Sem compromisso</p>
          </div>

          {/* Right: Illustration */}
          <div className="hidden lg:flex justify-center">
            <AssemblyIllustration />
          </div>
        </div>
      </section>

      {/* ── DOR EMOCIONAL ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-3 leading-tight">
              Você já passou por isso?
            </h2>
            <p className="text-zinc-500 text-base max-w-md mx-auto">
              Essas situações são mais comuns do que deveriam.
            </p>
          </div>

          {/* Chaos illustration - mobile */}
          <div className="flex lg:hidden justify-center mb-10">
            <ChaosIllustration />
          </div>

          <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
            <div className="grid sm:grid-cols-2 gap-4">
              <PainCard
                icon={MonitorOff}
                text="Você tentou abrir a transmissão na hora. Não funcionou."
                sub="Cinco minutos de atraso. Todo mundo esperando. Você no desespero."
              />
              <PainCard
                icon={UserMinus}
                text="Boa parte dos condôminos não apareceu."
                sub="A assembleia aconteceu, mas falta de quórum é sempre um risco real."
              />
              <PainCard
                icon={AlertOctagon}
                text="Você estava no microfone, no computador e respondendo dúvidas ao mesmo tempo."
                sub="Impossível conduzir bem quando você precisa operar tudo sozinho."
              />
              <PainCard
                icon={VolumeX}
                text="O áudio falhou no momento mais crítico da votação."
                sub="Ninguém ouviu o resultado. Ficou dúvida. Teve reclamação depois."
              />
            </div>

            {/* Chaos illustration - desktop */}
            <div className="hidden lg:flex justify-center">
              <ChaosIllustration />
            </div>
          </div>

          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <p className="text-sm font-bold text-emerald-800">
                Isso não precisa acontecer. Existe uma forma melhor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUÇÃO ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-zinc-950 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight">
              Na Assembleia Inteligente,<br />você conduz. A Vencer opera.
            </h2>
            <p className="text-zinc-400 text-base max-w-xl mx-auto">
              Nossa equipe fica presente durante toda a assembleia, cuidando da tecnologia do início ao fim.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              { icon: Camera, label: 'Câmeras', desc: 'Captação profissional com qualidade de imagem real.' },
              { icon: Mic, label: 'Áudio', desc: 'Microfones e som para todos ouvirem, sem chiado.' },
              { icon: Radio, label: 'Transmissão', desc: 'Moradores participam de onde estiverem.' },
              { icon: CheckSquare, label: 'Votação', desc: 'Presenciais e remotos votam com facilidade.' },
              { icon: Users, label: 'Equipe presencial', desc: 'Profissionais no local durante toda a assembleia.' },
              { icon: Film, label: 'Gravação', desc: 'Registro completo para ata e transparência.' },
              { icon: ShieldCheck, label: 'Plano B sempre pronto', desc: 'Se algo falhar, temos solução imediata.' },
              { icon: CheckCircle2, label: 'Síndico tranquilo', desc: 'Você foca nas decisões. Nós cuidamos do resto.' },
            ].map((item) => (
              <div key={item.label} className="bg-zinc-900 border border-white/8 rounded-2xl p-5 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all group text-center">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-black text-white mb-1.5">{item.label}</p>
                <p className="text-[11px] text-zinc-500 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => { track('solution_cta'); openQuiz(); }}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-7 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-emerald-500/20 group"
            >
              Quero meu diagnóstico gratuito
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ── COMPARATIVO ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 text-center mb-10">
            A diferença é clara.
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-zinc-50 border-2 border-dashed border-zinc-300 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <XCircle className="w-5 h-5 text-red-500" />
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest">Sem a Vencer</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Síndico operando câmera, áudio e reunião ao mesmo tempo',
                  'Moradores online com problema pra entrar',
                  'Áudio que falha na hora errada',
                  'Votação confusa e sem registro',
                  'Ninguém sabe direito quem votou o quê',
                  'Depois: "não ficou gravado"',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-500">
                    <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-5">
                <span className="bg-emerald-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Com a Vencer
                </span>
              </div>
              <div className="flex items-center gap-2 mb-5 pt-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest">Assembleia Inteligente</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Síndico foca 100% nas decisões',
                  'Moradores entram fácil, sem suporte do síndico',
                  'Áudio e vídeo profissional durante toda a reunião',
                  'Votação organizada e registrada',
                  'Tudo gravado para consulta posterior',
                  'Equipe Vencer resolve qualquer imprevisto na hora',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-800">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-zinc-50 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-3">Como funciona?</h2>
            <p className="text-zinc-500">É simples. Você faz o diagnóstico, a gente cuida do resto.</p>
          </div>
          <div className="space-y-8">
            <StepCard n="1" icon={FileText} title="Diagnóstico gratuito" desc="Conta sobre a sua assembleia: tamanho, formato, datas. A gente entende o que faz sentido para você." />
            <StepCard n="2" icon={Calendar} title="Planejamento feito pela Vencer" desc="Organizamos equipamentos, transmissão, votação e operação — antes da data." />
            <StepCard n="3" icon={Video} title="A assembleia acontece. Você conduz." desc="Nossa equipe está lá, operando tudo. Câmera, áudio, transmissão, votação. Síndico tranquilo." />
            <StepCard n="4" icon={Film} title="Gravação entregue" desc="Você recebe o registro completo da assembleia — para a ata, para os moradores, para transparência." />
          </div>
        </div>
      </section>

      {/* ── DEPOIMENTO PLACEHOLDER ───────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-4">
            <Quote className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-zinc-900 mb-6">O que síndicos dizem</h2>

          <div className="relative bg-zinc-50 border border-zinc-200 rounded-2xl overflow-hidden aspect-video mb-6">
            {CONFIG.TESTIMONIAL_VIDEO ? (
              <iframe src={CONFIG.TESTIMONIAL_VIDEO} className="w-full h-full" allowFullScreen title="Depoimento" loading="lazy" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-zinc-200 flex items-center justify-center text-zinc-500">
                  <Film className="w-6 h-6" />
                </div>
                <p className="text-zinc-500 text-sm font-semibold">Vídeo de depoimento</p>
                <p className="text-zinc-400 text-xs">Configure TESTIMONIAL_VIDEO em config.ts</p>
              </div>
            )}
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-emerald-500 fill-emerald-500" />)}
            </div>
            <p className="text-sm text-zinc-700 italic leading-relaxed">
              "Pela primeira vez na assembleia, consegui focar nas decisões. A equipe cuidou de tudo técnico. Os moradores participaram muito mais."
            </p>
            <p className="text-xs text-zinc-500 mt-3 font-semibold">— Síndico · Porto Alegre</p>
          </div>
        </div>
      </section>

      {/* ── OFERTA QR CODE ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-emerald-950 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-5">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">
              Exclusivo · Ecossistema Click Síndico
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Você está aqui.<br />Aproveite o diagnóstico gratuito.
          </h2>
          <p className="text-emerald-200/70 mb-8 max-w-lg mx-auto">
            Conta como é a sua assembleia e nossa equipe te mostra exatamente o que faz sentido pro seu condomínio.
          </p>
          <button
            onClick={() => { track('offer_cta'); openQuiz(); }}
            className="inline-flex items-center gap-2 bg-white hover:bg-zinc-100 text-emerald-900 font-black px-8 py-4 rounded-2xl text-base transition-all shadow-2xl group"
          >
            Fazer diagnóstico gratuito agora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-emerald-200/40 text-xs mt-4">1 minuto · Sem compromisso · 100% gratuito</p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-black text-zinc-900 text-center mb-10">Dúvidas frequentes</h2>
          <div>
            {[
              { q: 'O que é a Assembleia Inteligente?', a: 'É quando a Vencer Hub assume toda a operação técnica da sua assembleia: câmeras, microfones, transmissão ao vivo, votação e gravação. Nossa equipe fica presente do início ao fim para que o síndico se concentre só nas decisões.' },
              { q: 'A Vencer leva os equipamentos?', a: 'Sim. Câmeras, microfones, computadores e equipamentos de transmissão são levados e operados pela nossa equipe.' },
              { q: 'Funciona para assembleias presenciais, híbridas e online?', a: 'Funciona para todos os formatos. A estrutura é montada conforme o que o condomínio precisa.' },
              { q: 'A assembleia pode ser gravada?', a: 'Sim. A gravação completa fica disponível para ata, consulta dos moradores e prestação de contas.' },
              { q: 'E a votação dos moradores que estão online?', a: 'Apoiamos a participação e votação dos condôminos remotos durante a assembleia, de forma integrada com o presencial.' },
              { q: 'Como solicito um orçamento?', a: 'Faça o diagnóstico gratuito aqui e nossa equipe entra em contato para entender sua situação e apresentar a proposta ideal.' },
            ].map((item) => (
              <FAQ key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-zinc-950 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-5">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Sua próxima assembleia pode ser diferente.
          </h2>
          <p className="text-zinc-400 mb-8">
            Faça o diagnóstico gratuito e descubra o que a Vencer Hub pode fazer pelo seu condomínio.
          </p>
          <button
            onClick={() => { track('final_cta'); openQuiz(); }}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 py-4 rounded-2xl text-base transition-all shadow-2xl shadow-emerald-500/20 group mb-4"
          >
            Fazer diagnóstico gratuito
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <br />
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-500 hover:text-emerald-400 underline underline-offset-2 transition-colors"
            onClick={() => track('final_whatsapp')}
          >
            Ou fale direto pelo WhatsApp →
          </a>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="bg-[#0a0a0f] border-t border-white/5 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <div className="flex items-center gap-2">
            {CONFIG.VENCER_LOGO && <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-6 opacity-50" />}
            <span>© {new Date().getFullYear()} Vencer Hub</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => document.getElementById('privacy-modal')?.classList.remove('hidden')}
              className="hover:text-zinc-400 transition-colors"
            >
              Privacidade
            </button>
            <a href={CONFIG.MAIN_SITE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">vencerhub.com.br</a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors" onClick={() => track('footer_whatsapp')}>WhatsApp</a>
          </div>
        </div>
      </footer>

      {/* ── PRIVACY MODAL ────────────────────────────────────────────────────── */}
      <div id="privacy-modal" className="hidden fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) document.getElementById('privacy-modal')?.classList.add('hidden'); }}>
        <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-black text-zinc-900">Política de Privacidade</h2>
            <button onClick={() => document.getElementById('privacy-modal')?.classList.add('hidden')} className="text-zinc-400 hover:text-zinc-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3 text-xs text-zinc-600 leading-relaxed">
            <p><strong>Dados coletados:</strong> nome, WhatsApp, nome do condomínio e respostas ao questionário de diagnóstico.</p>
            <p><strong>Finalidade:</strong> exclusivamente para atendimento do diagnóstico solicitado e contato sobre serviços da Vencer Hub.</p>
            <p><strong>Compartilhamento:</strong> não vendemos dados. Usamos apenas canais de comunicação para o atendimento.</p>
            <p><strong>Seus direitos:</strong> acesso, correção ou exclusão dos dados pelo e-mail <a href="mailto:vencerhub@gmail.com" className="text-emerald-600 underline">vencerhub@gmail.com</a>.</p>
            <p>Leia a <a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline">Política de Privacidade completa</a>.</p>
          </div>
        </div>
      </div>

      {/* ── QUIZ MODAL ───────────────────────────────────────────────────────── */}
      {quizOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-[#0a0a0f] border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5">
              {CONFIG.VENCER_LOGO
                ? <img src={CONFIG.VENCER_LOGO} alt="Vencer Hub" className="h-7 w-auto" />
                : <span className="font-black text-white text-sm tracking-tight">VENCER HUB</span>
              }
              <span className="text-xs text-zinc-400 border-l border-white/15 pl-2.5">Diagnóstico gratuito</span>
            </div>
            <button onClick={closeQuiz} className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-zinc-100 shrink-0">
            <div
              className="h-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto flex items-center justify-center p-5">

            {/* ── Questions (steps 0 to QUIZ_STEPS.length-1) ── */}
            {quizStep < QUIZ_STEPS.length && (
              <div className="w-full max-w-md">
                {/* Step indicator */}
                <p className="text-xs text-zinc-400 font-bold text-center mb-6">
                  {quizStep + 1} de {QUIZ_STEPS.length}
                </p>

                {/* Minimalist Question Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600">
                    {React.createElement(QUIZ_STEPS[quizStep].icon, { className: 'w-7 h-7' })}
                  </div>
                </div>

                {/* Question */}
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 text-center mb-7 leading-tight">
                  {QUIZ_STEPS[quizStep].question}
                </h2>

                {/* Options */}
                <div className="space-y-3">
                  {QUIZ_STEPS[quizStep].options.map((option) => {
                    const isSelected = selected === option.label;
                    const OptionIcon = option.icon;
                    return (
                      <button
                        key={option.label}
                        onClick={() => handleAnswer(option.label)}
                        className={`w-full text-left px-4 py-4 rounded-2xl border-2 text-sm font-semibold transition-all duration-200 flex items-center gap-3.5 ${
                          isSelected
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800 scale-[0.99]'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-zinc-900'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-emerald-500 text-white' : 'bg-white border border-zinc-200 text-zinc-600'
                        }`}>
                          <OptionIcon className="w-4 h-4" />
                        </div>
                        <span className="flex-1">{option.label}</span>
                        {isSelected && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {quizStep > 0 && (
                  <button
                    onClick={() => setQuizStep(prev => prev - 1)}
                    className="mt-6 w-full text-center text-sm text-zinc-400 hover:text-zinc-600 transition-colors py-2"
                  >
                    ← Voltar
                  </button>
                )}
              </div>
            )}

            {/* ── Form (step === QUIZ_STEPS.length) ── */}
            {isForm && (
              <div className="w-full max-w-md">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-3">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black text-zinc-900 mb-2">Quase lá!</h2>
                  <p className="text-sm text-zinc-500">Informe seus dados para receber seu diagnóstico personalizado.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-1.5 block">
                      Seu nome *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Como prefere ser chamado?"
                      className="w-full bg-zinc-50 border-2 border-zinc-200 focus:border-emerald-500 text-zinc-900 rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors placeholder-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-1.5 block">
                      WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.whatsapp}
                      onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="(51) 9 9999-9999"
                      className="w-full bg-zinc-50 border-2 border-zinc-200 focus:border-emerald-500 text-zinc-900 rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors placeholder-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-1.5 block">
                      Nome do condomínio *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.condo}
                      onChange={e => setFormData({ ...formData, condo: e.target.value })}
                      placeholder="Ex: Residencial das Flores"
                      className="w-full bg-zinc-50 border-2 border-zinc-200 focus:border-emerald-500 text-zinc-900 rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors placeholder-zinc-400"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 accent-emerald-500 w-4 h-4 shrink-0"
                    />
                    <span className="text-xs text-zinc-500 leading-relaxed">
                      Autorizo a Vencer Hub a entrar em contato sobre este diagnóstico.{' '}
                      <button type="button" onClick={() => document.getElementById('privacy-modal')?.classList.remove('hidden')} className="text-emerald-600 underline">
                        Política de Privacidade
                      </button>
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting || !formData.consent}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-black font-black py-4 rounded-2xl text-sm transition-all shadow-lg shadow-emerald-500/20"
                  >
                    {submitting ? 'Salvando...' : 'Ver meu diagnóstico →'}
                  </button>
                </form>

                <button onClick={() => setQuizStep(QUIZ_STEPS.length - 1)} className="mt-4 w-full text-center text-sm text-zinc-400 hover:text-zinc-600 transition-colors py-2">
                  ← Voltar
                </button>
              </div>
            )}

            {/* ── Result (step === QUIZ_STEPS.length + 1) ── */}
            {isResult && (
              <div className="w-full max-w-md">
                <div className="text-center mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2">Diagnóstico concluído</p>
                  <h2 className="text-2xl font-black text-zinc-900 mb-3">
                    Oi, {formData.name.split(' ')[0]}!<br />Veja o que encontramos.
                  </h2>
                  <p className="text-sm text-zinc-500">
                    Com base nas suas respostas, essas são as principais oportunidades para a sua próxima assembleia:
                  </p>
                </div>

                {/* Results cards */}
                <div className="space-y-3 mb-6">
                  {result.solutions.map((sol, i) => {
                    const SolutionIcon = sol.icon;
                    return (
                      <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                          <SolutionIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-zinc-900 mb-0.5">{sol.title}</p>
                          <p className="text-xs text-zinc-600 leading-relaxed">{sol.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Urgency alert */}
                {result.isUrgent && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-black text-amber-800">Sua assembleia é em menos de 30 dias</p>
                      <p className="text-xs text-amber-700 mt-1">Vale entrar em contato logo para garantir disponibilidade da nossa equipe técnica.</p>
                    </div>
                  </div>
                )}

                {/* Summary */}
                <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 mb-6 text-xs text-zinc-600 space-y-2">
                  <p className="font-black text-zinc-800 mb-2 border-b border-zinc-200 pb-1.5 uppercase tracking-wider text-[10px]">
                    Resumo do seu condomínio
                  </p>
                  {answers.profile && (
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-zinc-400" />
                      <span><strong>Perfil:</strong> {answers.profile}</span>
                    </div>
                  )}
                  {answers.units && (
                    <div className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-zinc-400" />
                      <span><strong>Condomínio:</strong> {answers.units} — {formData.condo}</span>
                    </div>
                  )}
                  {answers.deadline && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      <span><strong>Prazo:</strong> {answers.deadline}</span>
                    </div>
                  )}
                  {answers.format && (
                    <div className="flex items-center gap-2">
                      <Radio className="w-3.5 h-3.5 text-zinc-400" />
                      <span><strong>Formato:</strong> {answers.format}</span>
                    </div>
                  )}
                  {answers.challenge && (
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-zinc-400" />
                      <span><strong>Maior desafio:</strong> {answers.challenge}</span>
                    </div>
                  )}
                </div>

                {/* WhatsApp CTA */}
                <button
                  onClick={buildWhatsApp}
                  className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black py-4 rounded-2xl text-sm transition-all shadow-xl shadow-emerald-500/20 group mb-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Falar com a Vencer Hub agora
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-zinc-400 text-center mb-4">Seu diagnóstico vai pré-preenchido na mensagem</p>

                <button onClick={closeQuiz} className="w-full text-sm text-zinc-400 hover:text-zinc-600 transition-colors py-2">
                  Fechar e explorar a página
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── STICKY CTA MOBILE ────────────────────────────────────────────────── */}
      <StickyMobileCTA onOpen={openQuiz} />
    </>
  );
}

// ─── Sticky mobile CTA ────────────────────────────────────────────────────────
function StickyMobileCTA({ onOpen }: { onOpen: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const obs = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-white/95 backdrop-blur-sm border-t border-zinc-200">
      <button
        onClick={() => { track('sticky_cta'); onOpen(); }}
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-3.5 rounded-2xl text-sm transition-all flex items-center justify-center gap-2"
      >
        <Radio className="w-4 h-4" /> Diagnóstico gratuito →
      </button>
    </div>
  );
}
