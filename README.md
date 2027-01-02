# Portfólio — Alexandre

Portfólio pessoal de Alexandre, desenvolvedor de software em Ribeirão Preto – SP, refeito em **React + TypeScript + Vite** com visual escuro e laranja, o logo **AB** laranja no topo da página e só o menu flutuando (com ícones e item ativo) ao rolar — no celular, menu limpo em painel.

**Site no ar:** https://alexandre-portfolio-five.vercel.app

## Tecnologias

- **React 19** — componentes e estado (filtro de projetos, formulário de contato)
- **TypeScript** — tipagem dos dados do portfólio (`src/data/portfolio.ts`)
- **Vite** — ambiente de desenvolvimento e build de produção
- **CSS puro** — tema escuro com laranja, layout responsivo
- **Formspree** — formulário de contato sem expor o e-mail na página
- **Vercel** — hospedagem e deploy automático a partir do GitHub

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## O que tem no site

- Logo AB laranja no topo da página, menu flutuante com ícones (Home, Projetos, Stack, Formação e Contato), foto, apresentação e números do portfólio.
- Faixa rolante com as tecnologias da stack.
- **6 projetos** com filtro Todos / Web / Desktop — 4 sites publicados e no ar:
  - [SHD Tactical Terminal](https://shd-tactical-terminal.vercel.app) — site interativo de The Division 2 (PT/EN)
  - [Cultura Nórdica](https://cultura-nordica.vercel.app) — deuses, runas, nove mundos e sagas
  - [Burger House](https://devburguer-ebon.vercel.app) — cardápio online de hamburgueria refeito em React, com carrinho e pedido pelo WhatsApp
  - [Pet Vida](https://petdev-sable.vercel.app) — site de pet shop com serviços, produtos e agendamento
  - SupriMed — sistema desktop em C# (Windows Forms)
  - SVendas — sistema de vendas desktop em Delphi com Oracle
- Stack completa, formação e trajetória.
- Formulário de contato via Formspree, com honeypot anti-spam e sem expor o e-mail na página.

## Estrutura

- `src/App.tsx` — página principal (nav, hero, projetos, stack, formação, contato).
- `src/components/LogoMark.tsx` — logo AB laranja em SVG.
- `src/components/ContactForm.tsx` — formulário de contato (Formspree).
- `src/data/portfolio.ts` — projetos, stack, trajetória e faixa de tecnologias.
- `src/index.css` — estilos do tema escuro/laranja.
- `public/assets/avatar.jpg` — foto do portfólio.
- `assets/` — foto e analytics do repositório, copiados para o build por `scripts/copy-assets.mjs`.
- `vercel.json` — configuração de deploy (framework Vite, build `npm run build`, saída `dist`).

Site criado por Alexandre. © 2026 Alexandre.
