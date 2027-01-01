# Portfólio — Alexandre

Portfólio pessoal de Alexandre, desenvolvedor de software em Ribeirão Preto – SP, refeito em **React + TypeScript + Vite** com visual escuro e laranja.

Site no ar: https://alexandre-portfolio-five.vercel.app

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

- Logo AB laranja no topo, foto e números do portfólio.
- 6 projetos com filtro Todos / Web / Desktop: SHD Tactical Terminal, Cultura Nórdica, Burger House (em React), Pet Vida, SupriMed e SVendas — 4 sites publicados e no ar.
- Stack, formação e trajetória.
- Formulário de contato via Formspree, sem expor o e-mail na página, com honeypot anti-spam.

## Estrutura

- `src/App.tsx` — página principal (nav, hero, projetos, stack, formação, contato).
- `src/components/` — logo AB e formulário de contato.
- `src/data/portfolio.ts` — projetos, stack e trajetória.
- `assets/` — foto (`avatar.jpg`) e analytics, copiados para o build por `scripts/copy-assets.mjs`.

Site criado por Alexandre. © 2026 Alexandre.
