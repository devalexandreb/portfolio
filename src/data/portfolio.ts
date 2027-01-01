export interface Project {
  name: string;
  kind: 'web' | 'desktop';
  live: boolean;
  url?: string;
  host: string;
  repo: string;
  desc: string;
  points: string[];
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    name: 'SHD Tactical Terminal', kind: 'web', live: true,
    url: 'https://shd-tactical-terminal.vercel.app', host: 'shd-tactical-terminal.vercel.app',
    repo: 'https://github.com/devalexandreb/shd-tactical-terminal',
    desc: 'Site interativo do jogo The Division 2 em estética de terminal tático, feito para a comunidade brasileira: builds, loot e guias num lugar só, rápido no celular.',
    points: ['Meta builds ligadas ao loot da semana, com onde farmar cada peça', 'Guias de raid com vídeos e busca de exóticos', 'Calculadora de DPS e loot semanal atualizado', 'Versão em português e inglês (PT/EN)'],
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'Cultura Nórdica', kind: 'web', live: true,
    url: 'https://cultura-nordica.vercel.app', host: 'cultura-nordica.vercel.app',
    repo: 'https://github.com/devalexandreb/cultura-nordica',
    desc: 'Site interativo em português sobre cultura nórdica — deuses, runas, nove mundos, sagas e linha do tempo viking.',
    points: ['Deuses e os nove mundos da mitologia nórdica', 'Runas e sagas em linguagem direta', 'Linha do tempo da era viking'],
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'Burger House', kind: 'web', live: true,
    url: 'https://devburguer-ebon.vercel.app', host: 'devburguer-ebon.vercel.app',
    repo: 'https://github.com/devalexandreb/devburguer',
    desc: 'Cardápio online de hamburgueria refeito em React: o cliente navega, monta o pedido no carrinho e finaliza enviando tudo formatado pelo WhatsApp.',
    points: ['Carrinho completo: adicionar, remover e total em tempo real', 'Componentes React reutilizáveis para cardápio e checkout', 'Layout responsivo, pensado para o celular'],
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
  },
  {
    name: 'Pet Vida', kind: 'web', live: true,
    url: 'https://petdev-sable.vercel.app', host: 'petdev-sable.vercel.app',
    repo: 'https://github.com/devalexandreb/petdev',
    desc: 'Site de pet shop com visual novo: serviços de banho e tosa, produtos e agendamento, em layout responsivo e leve.',
    points: ['Seções de serviços e produtos', 'Visual refeito, rápido no celular', 'Formulário de contato e agendamento'],
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'SupriMed', kind: 'desktop', live: false, host: 'SupriMed — Windows Forms',
    repo: 'https://github.com/devalexandreb/SupriMed',
    desc: 'Sistema desktop em C# para controle de produtos, fornecedores e estoque, com login de usuários e histórico completo de movimentações.',
    points: ['Arquitetura em camadas: Model, DAO e View', 'Padrão DAO (Data Access Object) no acesso a dados', 'Controle de entrada e saída com histórico'],
    tags: ['C#', '.NET', 'Windows Forms', 'CRUD'],
  },
  {
    name: 'SVendas', kind: 'desktop', live: false, host: 'SVendas — Delphi VCL',
    repo: 'https://github.com/devalexandreb/SVendas',
    desc: 'Sistema de vendas desktop em Delphi com banco de dados Oracle: cadastros completos, processo de venda, telas de consulta e relatórios.',
    points: ['Herança visual de formulários para padronizar as telas', 'Conexão com Oracle via FireDAC', 'Login de usuários e relatórios de vendas'],
    tags: ['Delphi', 'Object Pascal', 'Oracle', 'FireDAC'],
  },
];

export const STACK: [string, string[]][] = [
  ['Linguagens', ['C#', 'Delphi / Object Pascal', 'TypeScript', 'JavaScript', 'HTML5', 'CSS']],
  ['Frameworks e bibliotecas', ['React', 'Next.js', 'ASP.NET MVC', 'Windows Forms', 'Tailwind CSS']],
  ['Bancos de dados', ['SQL Server', 'Oracle', 'MySQL']],
  ['Design e ferramentas', ['Photoshop', 'Illustrator', 'CorelDraw', 'Git & GitHub']],
];

export const TIMELINE: [string, string, string, string][] = [
  ['2019 — 2020', 'Pós-graduação em Tecnologias para Aplicações Web', 'UNOPAR', ''],
  ['2019 — 2020', 'Desenvolvedor freelancer', '', 'Projetos de desenvolvimento sob demanda para clientes.'],
  ['2016 — 2018', 'Pós-graduação em Desenvolvimento Mobile', 'Estácio', ''],
  ['2013 — 2015', 'Graduação em Análise e Desenvolvimento de Sistemas', 'Centro Universitário Barão de Mauá', ''],
  ['2013', 'Estágio em design de jogos mobile', 'Prolos', 'Criação de layouts para jogos iOS e publicação de aplicativos na App Store — a origem do lado visual que carrego até hoje.'],
];

export const MARQUEE = ['React', 'C#', 'ASP.NET MVC', 'Delphi', 'TypeScript', 'JavaScript', 'Next.js', 'SQL Server', 'Oracle', 'MySQL', 'Tailwind CSS', 'Git & GitHub'];
