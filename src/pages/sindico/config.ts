/**
 * VENCER HUB — Landing Page Síndico
 * Arquivo de configuração central.
 * Substitua os valores abaixo antes de publicar.
 *
 * @see sindico.vencerhub.com
 */

export const CONFIG = {
  // ─── WhatsApp ─────────────────────────────────────────────────────────────
  WHATSAPP_NUMBER: '5353920006697',
  WHATSAPP_MESSAGE_DEFAULT: 'Olá! Fiz o diagnóstico da Assembleia Inteligente pelo Ecossistema Click Síndico e gostaria de conversar sobre a próxima assembleia do meu condomínio.',

  // ─── Redes Sociais ────────────────────────────────────────────────────────
  INSTAGRAM_URL: 'https://instagram.com/vencerhub', // ⚠️ SUBSTITUIR
  MAIN_SITE_URL: 'https://vencerhub.com.br',

  // ─── Analytics ────────────────────────────────────────────────────────────
  GTM_ID: '', // ⚠️ SUBSTITUIR: ex: GTM-XXXXXXX
  GA4_ID: '', // ⚠️ SUBSTITUIR: ex: G-XXXXXXXXXX
  META_PIXEL_ID: '', // ⚠️ SUBSTITUIR: ex: 1234567890123456

  // ─── Logos ────────────────────────────────────────────────────────────────
  VENCER_LOGO: '/images/logo/horizontal.png',
  CLICK_SINDICO_LOGO: null, // ⚠️ SUBSTITUIR: ex: '/images/logo/click-sindico.png'
  CREDITO_REAL_LOGO: null,  // ⚠️ SUBSTITUIR: ex: '/images/logo/credito-real.png'

  // ─── Vídeo de Depoimento ──────────────────────────────────────────────────
  TESTIMONIAL_VIDEO: '', // ⚠️ SUBSTITUIR: URL do vídeo (YouTube embed ou MP4)
  TESTIMONIAL_THUMBNAIL: '', // ⚠️ SUBSTITUIR: URL da thumbnail do vídeo

  // ─── Origem padrão para o CRM ─────────────────────────────────────────────
  LEAD_ORIGIN: 'QR_ECOSSISTEMA_CLICK_SINDICO',

  // ─── Supabase user_id do dono da conta (para vincular leads no CRM) ───────
  // Este campo é o user_id do administrador principal do Supabase (auth.users).
  // Necessário para inserir o lead na tabela `clients` com o user_id correto.
  SUPABASE_ADMIN_USER_ID: 'a4e6a515-564f-4710-8278-3e043646f461',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const msg = encodeURIComponent(message || CONFIG.WHATSAPP_MESSAGE_DEFAULT);
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${msg}`;
}

export function track(event: string, params?: Record<string, unknown>) {
  // Google Analytics 4
  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', event, params);
  }
  // Meta Pixel
  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('trackCustom', event, params);
  }
}
