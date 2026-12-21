# VELORA Studio

Site institucional e portfólio audiovisual em português. A página é gerada estaticamente com Next.js, React, TypeScript e Tailwind CSS.

## Desenvolvimento

- `npm ci` instala as dependências.
- `npm run dev` inicia o ambiente de desenvolvimento.
- `npm run typecheck` verifica os tipos.
- `npm run build` gera os arquivos prontos para publicação em `out/`.

## Conteúdo e mídia

Os seis projetos são demonstrações conceituais. Edite o nome, a categoria, a descrição, o texto alternativo e o caminho da foto em `src/content/studio.ts` e coloque os arquivos WebP em `public/media/`. A abertura usa `hero.webp` e `hero-mobile.webp`. A comparação usa `antes.webp` e `depois.webp`, com versões `-mobile`.

## Movimento e componentes

`src/components/studio-motion.ts` concentra as timelines GSAP ScrollTrigger da abertura e das seções. O comparador acompanha a rolagem até a primeira interação manual. A vitrine usa o FlipGallery do 21st.dev adaptado em `src/components/ui/flip-gallery.tsx`, com proporções responsivas, fotos persistentes e rotação que pode ser pausada. A configuração de movimento reduzido do sistema desativa a rotação e as timelines de rolagem.

Os componentes de página ficam em `src/components/` e os estilos globais em `src/app/globals.css`. O alias `@/components/ui` resolve para `src/components/ui`, que é o destino convencional dos componentes reutilizáveis do shadcn/ui. A integração usa o código fornecido e o Tailwind CSS 4 existente. Para usar o catálogo pelo CLI no futuro, rode `npx shadcn@latest init` na raiz do projeto, mantenha esse alias para `ui` e revise as alterações no arquivo global para preservar os estilos da VELORA antes de adicionar componentes.

## Contato e publicação

Preencha `studio.contacts` em `src/content/studio.ts` com os URLs completos de WhatsApp e Instagram e com o endereço de e-mail. Campos vazios aparecem como canais em configuração. Defina `NEXT_PUBLIC_SITE_URL` durante o build se publicar em outro domínio. Essa variável define as URLs canônicas e de compartilhamento.

Publique os arquivos de `out/` preservando a estrutura de diretórios, incluindo `_next/`. A página inicial é servida por `index.html`.
