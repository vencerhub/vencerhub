export type PortfolioCategoryId = 'eventos' | 'esportes' | 'cursos' | 'comercial';

export interface PortfolioPlaylist {
  label: string;
  id: string;
}

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
  playlists: PortfolioPlaylist[];
}

export interface PortfolioVideo {
  youtubeId: string;
  title: string;
  category: PortfolioCategoryId;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'eventos', label: 'Eventos', playlists: [{ label: 'Eventos', id: 'PLinM-uyZwDdHE5fca9YTjfxhLPhz0bimy' }] },
  {
    id: 'esportes',
    label: 'Esportes',
    // Lutas fazem parte de Esportes: a aba reúne as duas playlists.
    playlists: [
      { label: 'Esportes', id: 'PLinM-uyZwDdHWKBK50yReYiUCqPIZOYbj' },
      { label: 'Lutas', id: 'PLinM-uyZwDdHwgO2_3DtCx1Dy_eMuiTIX' },
    ],
  },
  { id: 'cursos', label: 'Cursos', playlists: [{ label: 'Cursos', id: 'PLinM-uyZwDdGJJASdlYaJQm3HaIlK-Q3N' }] },
  { id: 'comercial', label: 'Comercial', playlists: [{ label: 'Comercial', id: 'PLinM-uyZwDdGZfIXOU30_mng9z2XwS89W' }] },
];

// Ordem pensada para a aba "Todos": uma amostra variada nas primeiras posições.
export const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  { youtubeId: '3hC07f481lQ', title: 'Isso não é treino. É um despertar.', category: 'eventos' },
  { youtubeId: '9F8Xz7YmoCs', title: 'Luta completa — Gabriel Lourenço', category: 'esportes' },
  { youtubeId: 'oV1zGLcgU2s', title: 'Curso Bem Treinada — Boas-vindas', category: 'cursos' },
  { youtubeId: 'Kkb5_d52jD0', title: 'Imagens aéreas com drone', category: 'comercial' },
  { youtubeId: 'NhBnSyTxFrg', title: 'Pré-estreia Invernada Adulta — 35 CTG', category: 'eventos' },
  { youtubeId: 'CBWMDuurdac', title: 'Grenal 2 ou 10', category: 'esportes' },
  { youtubeId: 'ZIX3bj_0Ns0', title: 'Curso de canto — Nicollas Dellavega', category: 'cursos' },
  { youtubeId: 'YMXGr4Oc1P8', title: 'Bavaro Pizza', category: 'comercial' },
  { youtubeId: '71O5TJwHxhA', title: 'K1 — Ana Carine x Tiarla Miranda', category: 'esportes' },
  { youtubeId: '3-HjTdP9CEk', title: 'Abertura Copa ABAMF', category: 'eventos' },
  { youtubeId: 'koPZH5uazQ8', title: 'Indigoo Cursos — Boas-vindas', category: 'cursos' },
  { youtubeId: 'rFMz6M6j0RI', title: 'Copa Tiradentes', category: 'esportes' },
  { youtubeId: 'eAobWLDpvyI', title: 'Lollita SPA', category: 'comercial' },
  { youtubeId: 'HG8M0YL7U1g', title: 'Submission — Leo Medeiros x Pedro Marques', category: 'esportes' },
  { youtubeId: 'SQxA93Oz6E0', title: 'Evento ABEE', category: 'eventos' },
  { youtubeId: 'wGOWZugWCYU', title: 'Curso de brigadeiro — Morango', category: 'cursos' },
  { youtubeId: 'f8nM_GMYyoA', title: 'Futebol feminino — Realeza', category: 'esportes' },
  { youtubeId: 'nd0vOLQ4D_0', title: 'Carbelli Eventos', category: 'comercial' },
  { youtubeId: 'Q04RVNl1nko', title: 'Futebol de areia — Choque Livre', category: 'esportes' },
];

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const youtubePlaylistUrl = (playlistId: string) => `https://www.youtube.com/playlist?list=${playlistId}`;
