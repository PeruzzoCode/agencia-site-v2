# VELORA Studio

Site institucional e portfólio audiovisual em português. A página é gerada estaticamente com Next.js, React, TypeScript e Tailwind CSS.

## Desenvolvimento

- `npm ci` instala as dependências.
- `npm run dev` inicia o ambiente de desenvolvimento.
- `npm run typecheck` verifica os tipos.
- `npm run build` gera os arquivos prontos para publicação em `out/`.

## Conteúdo e mídia

Os seis projetos são demonstrações conceituais. Em `src/content/studio.ts`, cada projeto tem nome, categoria, descrição, texto alternativo e caminhos para imagem e vídeo. Coloque os arquivos correspondentes em `public/media/`. O showreel usa `showreel.mp4`. A abertura usa `hero.webp`, `hero-mobile.webp` e `hero.mp4`. A comparação usa `antes.webp` e `depois.webp`, com versões `-mobile`.

As imagens produzidas para o site foram comprimidas em WebP. Os clipes e o showreel são montagens silenciosas de imagens animadas, exportadas em MP4/H.264. Para a abertura, use um clipe curto e silencioso e um poster com enquadramento similar. As versões móveis e a preferência por movimento reduzido usam a imagem estática da abertura.

## Contato e publicação

Preencha `studio.contacts` em `src/content/studio.ts` com os URLs completos de WhatsApp e Instagram e com o endereço de e-mail. Campos vazios aparecem como canais em configuração. Defina `NEXT_PUBLIC_SITE_URL` durante o build se publicar em outro domínio. Essa variável define as URLs canônicas e de compartilhamento.

Publique os arquivos de `out/` preservando a estrutura de diretórios, incluindo `_next/`. A página inicial é servida por `index.html`.
