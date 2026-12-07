import { Fragment, useEffect, useState } from 'react';
import { about, contact, profile, projects, services, skills } from './content.js';
import Rivers from './Rivers.jsx';

const nav = [
  ['Services', '#services'],
  ['Selected work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="header__name" href="#top">{profile.name}</a>
        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`header__nav${open ? ' is-open' : ''}`} aria-label="Primary">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const words = profile.headline.split(' ');
  return (
    <section className="hero" id="top">
      <Rivers />
      <div className="hero__inner wrap">
        <p className="pill reveal" style={{ '--d': '0ms' }}>{profile.location}</p>
        <h1 className="hero__title" aria-label={profile.headline}>
          {words.map((word, i) => (
            <Fragment key={i}>
              <span className="word" aria-hidden="true" style={{ '--d': `${80 + i * 35}ms` }}>{word}</span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>
        <p className="hero__intro reveal" style={{ '--d': `${160 + words.length * 35}ms` }}>{profile.intro}</p>
        <div className="hero__actions reveal" style={{ '--d': `${240 + words.length * 35}ms` }}>
          <a className="btn btn--primary" href="#contact">Contact me</a>
          <a className="btn btn--secondary" href="#work">See my work</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section wrap" id="services" aria-labelledby="services-title">
      <h2 className="section__title" id="services-title">Services</h2>
      <ul className="rows">
        {services.map((s) => (
          <li className="row" key={s.name}>
            <h3 className="row__name">{s.name}</h3>
            <div>
              <p className="row__text">{s.text}</p>
              <p className="meta">{s.tools}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectMedia({ project }) {
  if (project.layout === 'phones') {
    return (
      <div className="media media--phones">
        {project.images.map((img) => (
          <div className="shot shot--phone" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" width="540" height="1200" />
          </div>
        ))}
      </div>
    );
  }
  const img = project.images[0];
  return (
    <div className="media media--wide">
      <div className="shot">
        <img src={img.src} alt={img.alt} loading="lazy" />
      </div>
    </div>
  );
}

function Project({ project, open, onToggle }) {
  const panelId = `panel-${project.id}`;
  return (
    <li className={`project${open ? ' is-open' : ''}`}>
      <h3 className="project__heading">
        <button className="project__toggle" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="project__name">{project.name}</span>
          <span className="project__cat">{project.category}, {project.year}</span>
          <span className="project__stack">{project.stack}</span>
          <span className="project__icon" aria-hidden="true" />
        </button>
      </h3>
      <p className="project__summary">{project.summary}</p>
      <div className="project__panel" id={panelId} inert={!open} aria-hidden={!open}>
        <div className="project__clip">
        <div className="panel">
          <ProjectMedia project={project} />
          <dl className="case">
            {project.caseStudy.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
            <div>
              <dt className="sr-only">Source code</dt>
              <dd><a className="link" href={project.link} target="_blank" rel="noreferrer">View source on GitHub</a></dd>
            </div>
          </dl>
        </div>
        </div>
      </div>
    </li>
  );
}

function Work() {
  const [openId, setOpenId] = useState(projects[0].id);
  return (
    <section className="section wrap" id="work" aria-labelledby="work-title">
      <h2 className="section__title" id="work-title">Selected work</h2>
      <ul className="projects">
        {projects.map((p) => (
          <Project
            key={p.id}
            project={p}
            open={openId === p.id}
            onToggle={() => setOpenId(openId === p.id ? null : p.id)}
          />
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section className="section wrap" id="about" aria-labelledby="about-title">
      <h2 className="section__title" id="about-title">About &amp; skills</h2>
      <div className="about__text">
        {about.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="skills">
        {skills.map(([group, items]) => (
          <div key={group}>
            <h3 className="skills__title">{group}</h3>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    ['Email', `mailto:${contact.email}`, contact.email],
    ['WhatsApp', contact.whatsappUrl, contact.whatsappDisplay],
    ['GitHub', contact.github, 'Mullet11'],
    ['LinkedIn', contact.linkedin, 'muhammad-rakha-athallah'],
  ];
  return (
    <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 className="contact__title" id="contact-title">Have a project in mind?</h2>
        <p className="meta">Available for freelance builds and technical collaboration.</p>
      </div>
      <ul className="contact__links">
        {links.map(([label, href, detail]) => (
          <li key={label}>
            <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
              <span className="contact__label">{label}</span>
              <span className="meta">{detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to selected work</a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </>
  );
}
