import {
  Mic2,
  Mic,
  Video,
  Camera,
  Palette,
  Radio,
  Plane,
  Layout,
  MousePointerClick,
  ClipboardList,
  Users,
  Scissors,
  Clapperboard
} from 'lucide-react';
import { Service, ServiceCategory } from '../types';

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string; description: string }[] = [
  {
    id: 'eventos',
    label: 'Eventos',
    description: 'Da divulgação à cobertura: tudo o que o seu evento precisa antes, durante e depois.'
  },
  {
    id: 'transmissoes',
    label: 'Transmissões',
    description: 'Podcasts, transmissões ao vivo e produção audiovisual com estrutura própria.'
  }
];

export const SERVICES_DATA: Service[] = [
  // ─────────────────────────── EVENTOS ───────────────────────────
  {
    id: "web-design",
    category: "eventos",
    title: "Site",
    shortDescription: "Site do evento com programação, informações e inscrição.",
    icon: Layout,
    tag: "Eventos",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Criamos o site do seu evento ou da sua marca: programação, palestrantes, local, patrocinadores e informações de inscrição reunidos em um só endereço, com visual alinhado à identidade do evento.",
    benefits: [
      "Sites Institucionais e de Eventos",
      "Programação, Palestrantes e Patrocinadores",
      "Design Responsivo (Celular e Computador)",
      "Integração com Inscrição e Formulários"
    ],
    portfolio: [
      {
        title: "ABEE-RS",
        url: "https://abee-rs.org.br",
        image: "/images/sites/abee.png",
        description: "Portal institucional e de serviços para a Associação Brasileira de Engenheiros Eletricistas do RS."
      },
      {
        title: "Dance360",
        url: "https://dance360.com.br",
        image: "/images/sites/dance360.png",
        description: "Plataforma EAD voltada para ensino de dança."
      },
      {
        title: "Menu de Negócios",
        url: "https://menudenegocios.com",
        image: "/images/sites/menudenegocios.png",
        description: "Plataforma de fomento a negócios locais e conexões."
      },
      {
        title: "IBAPE-RS",
        url: "https://ibape-rs.org.br",
        image: "/images/sites/ibapers.png",
        description: "Portal oficial de avaliações, cursos e perícias de engenharia do RS."
      },
      {
        title: "Igel Sobrea Advocacia",
        url: "https://igelsobrea.com.br",
        image: "/images/sites/igelsobrea.png",
        description: "Website institucional de advocacia."
      }
    ]
  },
  {
    id: "landing-page",
    category: "eventos",
    title: "Landing Page",
    shortDescription: "Página única focada em divulgar o evento e levar à inscrição.",
    icon: MousePointerClick,
    tag: "Eventos",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Desenvolvemos landing pages (LP) para lançamentos e eventos: uma página objetiva, com as informações essenciais e um caminho direto para a inscrição ou o contato.",
    benefits: [
      "Página Única e Objetiva",
      "Chamada Direta para Inscrição ou Contato",
      "Design Responsivo",
      "Integração com Formulários e WhatsApp"
    ]
  },
  {
    id: "captura",
    category: "eventos",
    title: "Captura",
    shortDescription: "Captura de inscrições e contatos do público do evento.",
    icon: ClipboardList,
    tag: "Eventos",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Montamos a estrutura de captura do seu evento: páginas e formulários para registrar inscrições e contatos do público, organizando as informações para a sua equipe.",
    benefits: [
      "Páginas e Formulários de Inscrição",
      "Organização dos Contatos Recebidos",
      "Integração com o Site ou a Landing Page do Evento"
    ]
  },
  {
    id: "identity",
    category: "eventos",
    title: "Design",
    shortDescription: "Design para impressos e para redes sociais.",
    icon: Palette,
    tag: "Eventos",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Criamos as peças visuais do seu evento e da sua marca, tanto para impressão quanto para redes sociais, mantendo uma identidade coerente em todos os materiais.",
    benefits: [
      "Arte para Impressos (Banners, Crachás, Folders)",
      "Cards e Peças para Redes Sociais",
      "Identidade Visual do Evento",
      "Aplicações em Papelaria e Brindes"
    ]
  },
  {
    id: "cobertura-evento",
    category: "eventos",
    title: "Cobertura do Evento",
    shortDescription: "Foto, vídeo e drone para registrar o seu evento.",
    icon: Camera,
    tag: "Eventos",
    image: "https://images.unsplash.com/photo-1542038787-86df27a55ec7?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Fazemos a cobertura completa do seu evento com fotografia, vídeo e imagens aéreas de drone. As fotos ficam disponíveis em galerias na plataforma Fotto.",
    benefits: [
      "Fotografia do Evento",
      "Vídeo de Cobertura",
      "Imagens Aéreas com Drone",
      "Galerias Online na Plataforma Fotto"
    ],
    portfolio: [
      {
        title: "Formatura Ana & Corporativo",
        url: "https://vencerhub.pixieset.com/formaturaana/",
        image: "https://images.pixieset.com/11999469/e6c5efb84c7ec0957b9e311eaad09a1c-large.jpg",
        description: "Registros de eventos acadêmicos, formaturas e celebrações."
      },
      {
        title: "Davi Aniversário 1 Ano",
        url: "https://vencerhub4.pixieset.com/danianiversario1ano/",
        image: "https://images.pixieset.com/762895201/0f337e888a1ef225c4db92d65983dcc3-large.jpeg",
        description: "Fotografia de aniversários infantis e festas de 1 ano."
      },
      {
        title: "Esportes",
        url: "https://vencerhub3.pixieset.com/esportes/",
        image: "https://images.pixieset.com/309946801/d99d2206301bb67ba5953c3ca9a3aa2b-large.JPG",
        description: "Fotografia esportiva registrando ação e a emoção dos atletas."
      },
      {
        title: "Malta Talks no Heliponto",
        url: "https://vencerhub5.pixieset.com/maltatalksnoheliponto/",
        image: "https://images.pixieset.com/088472411/2f51075837967023aae7cc8fae78a953-large.jpg",
        description: "Cobertura de talk show e networking."
      },
      {
        title: "Casamento Giuliane & Lukas",
        url: "https://vencerhub.pixieset.com/giulianeandlukas/",
        image: "https://images.pixieset.com/54750709/473f42c507eae302fb776a97c993d6c9-cover.jpg",
        description: "Cobertura fotográfica de casamento."
      },
      {
        title: "Assembleia Banricoop & Retratos",
        url: "https://vencerhub3.pixieset.com/assembleiabanricoop/",
        image: "https://images.pixieset.com/722326311/53dcb8bf4a429d3436b896b2ce6ad456-large.jpg",
        description: "Imagens institucionais de assembleia de cooperativa."
      }
    ]
  },

  // ───────────────────────── TRANSMISSÕES ─────────────────────────
  {
    id: "podcast",
    category: "transmissoes",
    title: "Podcast",
    shortDescription: "Produção própria: o PodeVencer, gravado no nosso estúdio.",
    icon: Mic2,
    tag: "Transmissões",
    image: "/images/centro/_U1A1807.jpg",
    fullDescription: "O PodeVencer é o podcast da casa, gravado no estúdio da Vencer Hub no Centro Histórico de Porto Alegre. Convidamos empreendedores e profissionais para conversar sobre negócios, carreira e trajetória.",
    benefits: [
      "Gravação Multicâmera no Estúdio",
      "Tratamento Acústico",
      "Edição do Episódio e Cortes para Redes Sociais"
    ],
    portfolio: [
      {
        title: "Estúdio Vencer Hub (Fotos)",
        url: "https://vencerhub.pixieset.com/vencerhub/",
        image: "/images/centro/_U1A1838.jpg",
        description: "Confira a estrutura física, iluminação e cenografia do nosso estúdio."
      },
      {
        title: "PodeVencer Podcast",
        url: "https://www.youtube.com/@PodeVencer",
        image: "/images/podcast/podevencer.png",
        description: "O podcast oficial da casa sobre empreendedorismo e carreira."
      }
    ]
  },
  {
    id: "podcast-externo",
    category: "transmissoes",
    title: "Podcast Externo",
    shortDescription: "Produção de podcasts para outras marcas.",
    icon: Mic,
    tag: "Transmissões",
    image: "/images/centro/_U1A1670.jpg",
    fullDescription: "Produzimos o podcast da sua marca: gravação, operação técnica e edição, com cenografia adaptada à sua identidade.",
    benefits: [
      "Gravação e Operação Técnica",
      "Cenografia Adaptada à Sua Marca",
      "Edição do Episódio e Cortes para Redes Sociais"
    ],
    portfolio: [
      {
        title: "Advocast Delas",
        url: "https://www.youtube.com/@advocastdelas",
        image: "/images/podcast/Advocast.jpg",
        description: "Podcast sobre advocacia feminina, empreendedorismo jurídico e carreira."
      },
      {
        title: "Oldcast",
        url: "https://www.youtube.com/@SOUOLDCAST",
        image: "/images/podcast/LOGO OLDCAST.jpg",
        description: "Podcast com conversas de veteranos do mercado."
      },
      {
        title: "Entregando o Jogo",
        url: "https://www.youtube.com/@EntregandooJogo",
        image: "/images/podcast/ENTREGANDO-O-JOGOlogo.png",
        description: "Estratégias e bastidores de negócios."
      },
      {
        title: "Poderosas do Digital",
        url: "https://www.youtube.com/@poderosasdodigital",
        image: "/images/podcast/Poderosas do digital.jpg",
        description: "Protagonismo feminino, liderança e marketing digital para mulheres."
      }
    ]
  },
  {
    id: "live-stream",
    category: "transmissoes",
    title: "Transmissão de Evento",
    shortDescription: "Transmissão ao vivo do seu evento, palestra ou lançamento.",
    icon: Radio,
    tag: "Transmissões",
    image: "/images/centro/_U1A1841.jpg",
    fullDescription: "Realizamos a transmissão ao vivo do seu evento, palestra ou lançamento, com múltiplas câmeras e corte ao vivo para as plataformas que você escolher.",
    benefits: [
      "Transmissão com Múltiplas Câmeras",
      "Corte ao Vivo (Switching)",
      "Transmissão para YouTube e Redes Sociais",
      "Gravação do Evento para Edição Posterior"
    ]
  },
  {
    id: "assembleia-inteligente",
    category: "transmissoes",
    title: "Assembleia Inteligente",
    shortDescription: "Estrutura para assembleias de condomínio presenciais, híbridas e online.",
    icon: Users,
    tag: "Transmissões",
    image: "https://images.pixieset.com/722326311/53dcb8bf4a429d3436b896b2ce6ad456-large.jpg",
    fullDescription: "Página dedicada à Assembleia Inteligente.",
    benefits: [],
    path: "/sindico"
  },
  {
    id: "captacao",
    category: "transmissoes",
    title: "Captura",
    shortDescription: "Captação de áudio e vídeo no estúdio ou no local.",
    icon: Video,
    tag: "Transmissões",
    image: "/images/centro/_U1A1809.jpg",
    fullDescription: "Fazemos a captação de áudio e vídeo das suas gravações, no nosso estúdio ou no local do seu evento, com operação técnica da nossa equipe.",
    benefits: [
      "Captação de Vídeo com Múltiplas Câmeras",
      "Captação de Áudio",
      "No Estúdio ou no Local"
    ]
  },
  {
    id: "video",
    category: "transmissoes",
    title: "Edição de Vídeo",
    shortDescription: "Edição de vídeos, episódios e cortes para redes sociais.",
    icon: Scissors,
    tag: "Transmissões",
    image: "/images/centro/_U1A1754.jpg",
    fullDescription: "Editamos o material gravado: episódios de podcast, transmissões, vídeos institucionais e cortes para redes sociais.",
    benefits: [
      "Edição de Episódios e Transmissões",
      "Cortes Verticais para Redes Sociais",
      "Legendas e Motion Graphics",
      "Correção de Cor"
    ]
  },
  {
    id: "drone",
    category: "transmissoes",
    title: "Drone",
    shortDescription: "Imagens aéreas para eventos, institucionais e transmissões.",
    icon: Plane,
    tag: "Transmissões",
    image: "https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?auto=format&fit=crop&w=1200&q=80",
    fullDescription: "Captamos imagens aéreas com drone para eventos, vídeos institucionais e transmissões, mostrando o local e a dimensão do seu projeto.",
    benefits: [
      "Filmagem Aérea",
      "Fotos Aéreas",
      "Cobertura de Eventos"
    ]
  },
  {
    id: "audiovisual",
    category: "transmissoes",
    title: "Audiovisual",
    shortDescription: "Produtora audiovisual: do roteiro à entrega final.",
    icon: Clapperboard,
    tag: "Transmissões",
    image: "/images/centro/_U1A1744.jpg",
    fullDescription: "Como produtora audiovisual, cuidamos do seu projeto do planejamento à entrega: roteiro, gravação, edição e finalização de vídeos institucionais e conteúdos para a sua marca.",
    benefits: [
      "Planejamento e Roteiro",
      "Gravação no Estúdio ou no Local",
      "Edição e Finalização",
      "Vídeos Institucionais"
    ],
    portfolio: [
      {
        title: "Curso de Canto - Nicollas Dellavega",
        url: "https://www.youtube.com/watch?v=ZIX3bj_0Ns0",
        image: "https://img.youtube.com/vi/ZIX3bj_0Ns0/maxresdefault.jpg",
        description: "Vídeo de introdução e técnica vocal."
      },
      {
        title: "Curso de Brigadeiro - Receita Morango",
        url: "https://www.youtube.com/watch?v=wGOWZugWCYU",
        image: "https://img.youtube.com/vi/wGOWZugWCYU/maxresdefault.jpg",
        description: "Direção de cena e captação de receita."
      },
      {
        title: "Curso Bem Treinada - Boas Vindas",
        url: "https://www.youtube.com/watch?v=oV1zGLcgU2s",
        image: "https://img.youtube.com/vi/oV1zGLcgU2s/maxresdefault.jpg",
        description: "Vídeo de boas-vindas para portal fitness."
      },
      {
        title: "Curso Método Lapidar - Agachamento",
        url: "https://www.youtube.com/watch?v=1HMtN8rEwxI",
        image: "https://img.youtube.com/vi/1HMtN8rEwxI/maxresdefault.jpg",
        description: "Aula prática gravada e editada."
      },
      {
        title: "Indigoo Cursos - Boas Vindas",
        url: "https://www.youtube.com/watch?v=koPZH5uazQ8",
        image: "https://img.youtube.com/vi/koPZH5uazQ8/maxresdefault.jpg",
        description: "Vídeo de abertura de cursos corporativos."
      },
      {
        title: "Curso Método Lapidar - Balanço Energético",
        url: "https://www.youtube.com/watch?v=HuLFvmrB5eo",
        image: "https://img.youtube.com/vi/HuLFvmrB5eo/maxresdefault.jpg",
        description: "Aula teórica com grafismos de apoio."
      },
      {
        title: "Curso de Transição de Carreira",
        url: "https://youtu.be/Tj9ZztlbpEE",
        image: "https://img.youtube.com/vi/Tj9ZztlbpEE/maxresdefault.jpg",
        description: "Conteúdo educacional sobre mudança de carreira."
      }
    ]
  }
];

/** Link de cada serviço: a página de detalhe, ou uma página própria quando houver. */
export const getServicePath = (service: Service) => service.path ?? `/servico/${service.id}`;

/** Endereços antigos que passaram a apontar para outro serviço. */
export const SERVICE_ID_ALIASES: Record<string, string> = {
  fotografia: 'cobertura-evento'
};
