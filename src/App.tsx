import { useState } from 'react';
import LogoMark from './components/LogoMark';
import ContactForm from './components/ContactForm';
import { PROJECTS, STACK, TIMELINE, MARQUEE, type Project } from './data/portfolio';

const GITHUB = 'https://github.com/devalexandreb';

function Nav() {
  return (
    <nav>
      <div className="wrap nav-in">
        <a className="logo" href="#topo" aria-label="Alexandre — início"><LogoMark /></a>
        <div className="nav-links">
          <a href="#projetos">Projetos</a>
          <a href="#stack" className="hide-s">Stack</a>
          <a href="#formacao" className="hide-s">Formação</a>
          <a href="#contato">Contato</a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="nav-cta">GitHub ↗</a>
        </div>
      </div>
    </nav>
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
        <h2>Vamos construir alguma coisa?</h2>
        <p>
          Para conversar sobre desenvolvimento — sistema desktop, web ou os dois —
          manda uma mensagem pelo formulário. Os projetos acima estão com o código
          aberto no <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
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
          <a href="#contato">Contato</a> ·{' '}
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> ·{' '}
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
