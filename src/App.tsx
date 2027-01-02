import { useEffect, useRef, useState, type MouseEvent } from 'react';
import LogoMark from './components/LogoMark';
import ContactForm from './components/ContactForm';
import { PROJECTS, STACK, TIMELINE, MARQUEE, type Project } from './data/portfolio';

const GITHUB = 'https://github.com/devalexandreb';

const NAV_ICONS: Record<string, string[]> = {
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M9.5 21v-6h5v6'],
  projetos: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  stack: ['M12 3 3 8l9 5 9-5-9-5z', 'M3 13l9 5 9-5'],
  formacao: ['M12 4 2 9l10 5 10-5-10-5z', 'M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5', 'M22 9v5'],
  contato: ['M3 5h18v14H3z', 'M3 7l9 6 9-6'],
};

function NavIcon({ name }: { name: string }) {
  return (
    <svg className="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
      {NAV_ICONS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

function Nav() {
  const [active, setActive] = useState('topo');
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  // Trava do clique: durante a rolagem suave até a seção clicada, o
  // scrollspy não troca o destaque pelas seções do caminho — é isso que
  // fazia o item anterior continuar "selecionado".
  const lockRef = useRef({ id: '', until: 0 });

  useEffect(() => {
    const ids = ['projetos', 'stack', 'formacao', 'contato'];
    let raf = 0;
    function update() {
      raf = 0;
      const lock = lockRef.current;
      if (lock.id && Date.now() < lock.until) {
        const target = document.getElementById(lock.id);
        if (target && Math.abs(target.getBoundingClientRect().top - 92) < 32) {
          lock.until = 0; // chegou ao destino: scrollspy volta a mandar
        } else {
          return;
        }
      }
      const line = 96;
      let current = 'topo';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contato';
      }
      setActive(current);
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    function cancelLock() { lockRef.current.until = 0; onScroll(); }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', cancelLock, { passive: true });
    window.addEventListener('touchmove', cancelLock, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', cancelLock);
      window.removeEventListener('touchmove', cancelLock);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Menu do celular: fecha com Esc, tocando fora ou ao voltar para
  // uma largura de desktop.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setOpen(false); }
    function onDoc(e: globalThis.MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onResize() { if (window.innerWidth > 760) setOpen(false); }
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDoc);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  function go(id: string) {
    return (e: MouseEvent<HTMLAnchorElement>) => {
      setOpen(false);
      setActive(id);
      lockRef.current = { id, until: Date.now() + 1200 };
      // Tira o foco do item tocado/clicado para ele não ficar com
      // aparência de selecionado depois de trocar de menu.
      if (e.detail > 0) e.currentTarget.blur();
    };
  }

  function link(id: string, label: string, icon: string) {
    return (
      <a
        href={`#${id}`}
        className={active === id ? 'active' : ''}
        aria-current={active === id ? true : undefined}
        onClick={go(id)}
      >
        <NavIcon name={icon} />
        {label}
      </a>
    );
  }

  // O logo fica parado no topo da página (some ao rolar); só o menu
  // é fixo e flutua, sem fundo atrás acompanhando.
  return (
    <>
      <a className="logo-static" href="#topo" aria-label="Alexandre — início" onClick={go('topo')}>
        <LogoMark />
      </a>
      <nav ref={navRef} aria-label="Menu principal">
        <div className="nav-in">
          <button
            type="button"
            className={`menu-btn${open ? ' open' : ''}`}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={(e) => {
              setOpen(!open);
              if (e.detail > 0) e.currentTarget.blur();
            }}
          >
            <span /><span /><span />
          </button>
          <div id="menu-principal" className={`nav-links${open ? ' open' : ''}`}>
            {link('topo', 'Home', 'home')}
            {link('projetos', 'Projetos', 'projetos')}
            {link('stack', 'Stack', 'stack')}
            {link('formacao', 'Formação', 'formacao')}
            {link('contato', 'Contato', 'contato')}
          </div>
        </div>
      </nav>
    </>
  );
}

function Hero() {
  const stats: [string, string][] = [
    ['6', 'projetos no portfólio'],
    ['4', 'sites publicados e no ar'],
    ['1+2', 'graduação e pós-graduações'],
    ['3', 'bancos: SQL Server, Oracle e MySQL'],
  ];
  return (
    <header className="hero" id="topo">
      <div className="wrap">
        <div className="hero-in">
          <div>
            <span className="eyebrow"><i />Ribeirão Preto – SP · Brasil</span>
            <h1>Alexandre<span className="dot">.</span></h1>
            <p className="role">Desenvolvedor de software</p>
            <p className="lead">
              Formado em <strong>Análise e Desenvolvimento de Sistemas</strong>, com
              pós-graduação em Desenvolvimento Mobile e em Tecnologias para Aplicações
              Web. Trabalho com <strong>C#, ASP.NET MVC e Delphi</strong> em sistemas
              desktop e de gestão — e construo para a web com <strong>React</strong>.
            </p>
            <div className="btns">
              <a className="btn primary" href="#projetos">Ver projetos ↓</a>
              <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">github.com/devalexandreb ↗</a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src="/assets/avatar.jpg" alt="Foto de Alexandre" />
            <figcaption className="mono">// desktop + web, sem complicar</figcaption>
          </figure>
        </div>
        <div className="stats">
          {stats.map(([n, label]) => (
            <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
          ))}
        </div>
      </div>
    </header>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

function ProjectCard(p: Project) {
  return (
    <article className="card">
      <div className="browser"><i /><i /><i /><span>{p.host}</span></div>
      <div className="card-body">
        <div className="card-top">
          <h3>{p.name}</h3>
          {p.live
            ? <span className="badge live">● Site no ar</span>
            : <span className="badge">Desktop</span>}
        </div>
        <p>{p.desc}</p>
        <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      </div>
      <div className="card-links">
        {p.url && <a className="go" href={p.url} target="_blank" rel="noreferrer">Visitar site ↗</a>}
        <a href={p.repo} target="_blank" rel="noreferrer">Código no GitHub ↗</a>
      </div>
    </article>
  );
}

type Filter = 'todos' | 'web' | 'desktop';

function Projects() {
  const [filter, setFilter] = useState<Filter>('todos');
  const counts: Record<Filter, number> = {
    todos: PROJECTS.length,
    web: PROJECTS.filter((p) => p.kind === 'web').length,
    desktop: PROJECTS.filter((p) => p.kind === 'desktop').length,
  };
  const shown = PROJECTS.filter((p) => filter === 'todos' || p.kind === filter);
  const opts: [Filter, string][] = [['todos', 'Todos'], ['web', 'Web'], ['desktop', 'Desktop']];
  return (
    <section id="projetos">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>Projetos<span>.</span></h2>
            <p>Do sistema desktop de gestão ao terminal tático interativo — seis projetos que mostram o que construo para desktop e para a web.</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar projetos">
            {opts.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={filter === value ? 'on' : ''}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}<small>{counts[value]}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          {shown.map((p) => <ProjectCard key={p.name} {...p} />)}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>Stack<span>.</span></h2>
            <p>Do desktop clássico à web moderna — e o lado visual, que vem da experiência com design de interfaces.</p>
          </div>
        </div>
        <div className="stack-grid">
          {STACK.map(([title, items]) => (
            <div className="stack-col" key={title}>
              <h3>{title}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="formacao">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>Formação e trajetória<span>.</span></h2>
            <p>Graduação e duas pós-graduações na área, com experiência em desenvolvimento freelance e design de interfaces.</p>
          </div>
        </div>
        <div className="timeline">
          {TIMELINE.map(([when, title, where, desc]) => (
            <div className="tl" key={when + title}>
              <time>{when}</time>
              <div>
                <h3>{title}</h3>
                {where && <p className="where">{where}</p>}
                {desc && <p>{desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <div className="wrap">
      <div className="contact" id="contato">
        <div className="contact-text">
          <h2>Vamos construir alguma coisa?</h2>
          <p>
            Conta pelo formulário um pouco sobre o projeto ou a oportunidade — a
            mensagem chega direto no meu e-mail. Se preferir, o código dos
            projetos está aberto no GitHub.
          </p>
          <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">
            github.com/devalexandreb ↗
          </a>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap foot-in">
        <span>Alexandre — Desenvolvedor de software · Ribeirão Preto – SP</span>
        <span>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          {' · '}
          <a href="#topo">Voltar ao topo ↑</a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <main>
        <Projects />
        <Stack />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
