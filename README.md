# Pet Service — Site institucional

Site institucional para clínica veterinária, desenvolvido em **Next.js 14 + TypeScript + Tailwind CSS**, com identidade visual baseada na logo da marca (vermelho, branco e tons suaves de rosa).

## Como rodar o projeto

Este ambiente não tinha Node.js instalado, então o projeto foi criado mas **ainda não foi testado em navegador**. Para rodar:

1. Instale o [Node.js LTS](https://nodejs.org/) (versão 18 ou superior).
2. Na pasta do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse `http://localhost:3000` no navegador.

## Estrutura

- `app/` — rotas, layout, metadata e estilos globais (App Router).
- `components/` — todos os componentes de UI (Header, Hero, Services, Contact, Footer, etc.).
- `lib/data.ts` — conteúdo editável do site (textos, serviços, dados de contato, FAQ). **É aqui que você troca os textos provisórios pelos definitivos.**

## O que substituir antes de publicar

Tudo marcado como "Conteúdo provisório" em `lib/data.ts` e nos componentes (`About.tsx`, `Hero.tsx`, `Services.tsx`) deve ser revisado:

- Telefone, WhatsApp, e-mail e endereço (`lib/data.ts` → `siteConfig`).
- Textos institucionais (sobre a clínica, descrições de serviço).
- Link do botão flutuante do WhatsApp (`siteConfig.whatsappLink`).
- O formulário de contato (`components/ContactForm.tsx`) hoje **simula** o envio — conecte a um backend, serviço de e-mail (ex: Resend, Formspree) ou API própria antes de publicar.

## Logo

A logo em `components/Logo.tsx` é uma recriação vetorial (SVG) da identidade visual enviada, ajustável em cor (`variant="default" | "white"`) e usada no cabeçalho, na seção Sobre e no rodapé. Se você tiver o arquivo original em alta resolução (PNG/SVG), pode substituí-lo: salve em `public/logo.png` e troque o uso de `<Logo />` por `<Image src="/logo.png" ... />` do `next/image`.
