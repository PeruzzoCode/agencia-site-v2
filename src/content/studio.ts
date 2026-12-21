export const studio = {
  name: 'VELORA Studio',
  description: 'Estúdio de produção audiovisual. Imagens comerciais, vídeos de produto e criativos publicitários com inteligência artificial e edição profissional.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://velora-studio-woad.vercel.app',
  contacts: {
    whatsapp: '',
    instagram: '',
    email: '',
  },
}

export type Project = {
  slug: string
  name: string
  category: (typeof categories)[number]
  image: string
  video: string
  alt: string
  description: string
}

export const categories = ['Perfumes', 'Cosméticos', 'Joias e acessórios', 'Moda', 'Tecnologia', 'Produtos comerciais'] as const

export const projects: Project[] = [
  {
    slug: 'noir',
    name: 'NOIR',
    category: 'Perfumes',
    image: '/media/noir.webp',
    video: '/media/noir.mp4',
    alt: 'Frasco âmbar de perfume entre rochas escuras, iluminado por um contraluz laranja',
    description: 'Um perfume em vidro âmbar, cercado por rocha vulcânica. A luz rasante revela o frasco aos poucos.',
  },
  {
    slug: 'aqua',
    name: 'AQUA',
    category: 'Cosméticos',
    image: '/media/aqua.webp',
    video: '/media/aqua.mp4',
    alt: 'Frasco de sérum turquesa envolto em respingos de água',
    description: 'Água em suspensão e reflexos turquesa enquadram um sérum de vidro fosco.',
  },
  {
    slug: 'aurea',
    name: 'ÁUREA',
    category: 'Joias e acessórios',
    image: '/media/aurea.webp',
    video: '/media/aurea.mp4',
    alt: 'Anel escultural de ouro em close sobre um fundo escuro',
    description: 'Um estudo de luz em macro que acompanha as curvas e o polimento de um anel dourado.',
  },
  {
    slug: 'entre-linhas',
    name: 'ENTRE LINHAS',
    category: 'Moda',
    image: '/media/entre-linhas.webp',
    video: '/media/entre-linhas.mp4',
    alt: 'Modelo com casaco escuro em um editorial de moda monocromático',
    description: 'Uma silhueta em movimento, entre concreto e vento, em um editorial monocromático.',
  },
  {
    slug: 'frequencia',
    name: 'FREQUÊNCIA',
    category: 'Tecnologia',
    image: '/media/frequencia.webp',
    video: '/media/frequencia.mp4',
    alt: 'Fones de ouvido pretos com contornos iluminados em azul',
    description: 'O desenho industrial de um fone de ouvido ganha volume com luz azul e reflexos metálicos.',
  },
  {
    slug: 'pulso',
    name: 'PULSO',
    category: 'Produtos comerciais',
    image: '/media/pulso.webp',
    video: '/media/pulso.mp4',
    alt: 'Lata vermelha com gotas de condensação e laranja em um cenário quente',
    description: 'Luz de flash, condensação e casca de laranja em uma composição para uma bebida cítrica.',
  },
]

export const services = [
  { name: 'Imagens publicitárias', description: 'Fotografia de produto e composições comerciais para catálogos, e-commerce e campanhas.', image: '/media/aurea.webp' },
  { name: 'Vídeos cinematográficos de produtos', description: 'Filmes curtos com direção de arte, montagem e tratamento de cor.', image: '/media/noir.webp' },
  { name: 'Criativos para campanhas digitais', description: 'Peças visuais pensadas para mídia paga e redes sociais.', image: '/media/aqua.webp' },
  { name: 'Variações de anúncios', description: 'Desdobramentos de uma mesma campanha para testar formatos, ganchos e composições.', image: '/media/pulso.webp' },
]
