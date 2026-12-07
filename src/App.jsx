import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { about, contact, profile, projects, services, skills, workSteps } from './content.js';
import { brandIcons } from './icons.js';
import Rivers from './Rivers.jsx';

const nav = [
  ['Services', '#services'],
  ['Selected work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

const projectName = Object.fromEntries(projects.map((p) => [p.id, p.name]));

/* Reveal once, the first time an element scrolls into view (NN/g: secondary content, first time only). */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-in', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Icon({ name, size = 16 }) {
  const d = brandIcons[name];
  if (!d) return null;
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

const MailIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
);

const ProfileIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10.5" r="2.2" />
    <path d="M5.8 16.5c.6-1.8 1.8-2.7 3.2-2.7s2.6.9 3.2 2.7M14.5 9.5h3.5M14.5 13h3.5" />
  </svg>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('keydown', close);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap header__inner">
        <a className="header__name" href="#top">{profile.name}</a>
        <button className="header__toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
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
  const ref = useReveal();
  return (
    <section className="section wrap" id="services" aria-labelledby="services-title" ref={ref}>
      <h2 className="section__title" id="services-title">Services</h2>
      <ul className="rows">
        {services.map((s) => (
          <li className="row" key={s.name}>
            <h3 className="row__name">{s.name}</h3>
            <div>
              <p className="row__text">{s.text}</p>
              <ul className="chips" data-reveal aria-label={`Tools for ${s.name.toLowerCase()}`}>
                {s.tools.map((t, i) => (
                  <li className="chip" key={t} style={{ '--i': i }}>
                    <Icon name={t} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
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
        {project.images.map((img, i) => (
          <div className="shot shot--phone stagger" style={{ '--i': i }} key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" width="540" height="1200" />
          </div>
        ))}
      </div>
    );
  }
  const img = project.images[0];
  return (
    <div className="media media--wide">
      <div className="shot stagger" style={{ '--i': 0 }}>
        <img src={img.src} alt={img.alt} loading="lazy" />
      </div>
    </div>
  );
}

function Project({ project, open, onToggle, onPreview }) {
  const panelId = `panel-${project.id}`;
  return (
    <li className={`project${open ? ' is-open' : ''}`} id={`project-${project.id}`} data-reveal>
      <h3 className="project__heading">
        <button
          className="project__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          onMouseEnter={() => onPreview(open ? null : project)}
          onMouseLeave={() => onPreview(null)}
        >
          <span className="project__name">{project.name}</span>
          <span className="project__cat">{project.category}, {project.year}</span>
          <span className="project__stack">{project.stack}</span>
          <span className="project__icon" aria-hidden="true" />
        </button>
      </h3>
      <p className="project__summary">{project.summary}</p>
      <div className="project__panel" id={panelId} hidden={!open}>
        <div className="panel">
          <ProjectMedia project={project} />
          <dl className="case">
            {project.caseStudy.map(([term, text], i) => (
              <div className="stagger" style={{ '--i': i + 1 }} key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
            <div className="stagger" style={{ '--i': project.caseStudy.length + 1 }}>
              <dt className="sr-only">Source code</dt>
              <dd><a className="link" href={project.link} target="_blank" rel="noreferrer">View source on GitHub</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </li>
  );
}

/* Small screenshot that follows the cursor over closed project rows (desktop pointers only). */
function CursorPreview({ project }) {
  const ref = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const move = (e) => { target.current = { x: e.clientX, y: e.clientY }; };
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      el.style.transform = `translate3d(${pos.current.x + 24}px, ${pos.current.y - 90}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const img = project?.images[0];
  return (
    <div className={`peek${project ? ' is-on' : ''}${project?.layout === 'phones' ? ' peek--phone' : ''}`} ref={ref} aria-hidden="true">
      {img && <img src={img.src} alt="" />}
    </div>
  );
}

function Work({ openId, setOpenId, openProject }) {
  const ref = useReveal();
  const [preview, setPreview] = useState(null);
  const [canPeek, setCanPeek] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)');
    const update = () => setCanPeek(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section className="section wrap" id="work" aria-labelledby="work-title" ref={ref}>
      <h2 className="section__title" id="work-title">Selected work</h2>
      <ul className="projects">
        {projects.map((p) => (
          <Project
            key={p.id}
            project={p}
            open={openId === p.id}
            onToggle={() => { setPreview(null); if (openId === p.id) setOpenId(null); else openProject(p.id); }}
            onPreview={canPeek ? setPreview : () => {}}
          />
        ))}
      </ul>
      {canPeek && <CursorPreview project={preview} />}
    </section>
  );
}

function About({ showProject }) {
  const ref = useReveal();
  const [active, setActive] = useState(null);
  const activeEntry = skills.flatMap(([, items]) => items).find(([name]) => name === active);

  return (
    <section className="section wrap" id="about" aria-labelledby="about-title" ref={ref}>
      <h2 className="section__title" id="about-title">About &amp; skills</h2>
      <div className="about__text">
        {about.map((p) => <p key={p}>{p}</p>)}
      </div>

      <div className="skills-head">
        <p className="meta">Pick a skill to see where I used it.</p>
        <p className="used" aria-live="polite">
          {activeEntry && (
            <>
              <span className="used__label">{activeEntry[0]} is used in </span>
              {activeEntry[1].map((id, i) => (
                <Fragment key={id}>
                  {i > 0 && ', '}
                  {id === 'coursework' ? (
                    <span>university coursework</span>
                  ) : (
                    <button className="used__link" onClick={() => showProject(id)}>{projectName[id]}</button>
                  )}
                </Fragment>
              ))}
            </>
          )}
        </p>
      </div>

      <div className="skills">
        {skills.map(([group, items], gi) => (
          <div key={group} data-reveal style={{ '--i': gi }}>
            <h3 className="skills__title">{group}</h3>
            <ul>
              {items.map(([name]) => (
                <li key={name}>
                  <button
                    className={`skill${active === name ? ' is-active' : ''}`}
                    aria-pressed={active === name}
                    onClick={() => setActive(active === name ? null : name)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowIWork() {
  const ref = useReveal();
  return (
    <section className="section wrap" id="process" aria-labelledby="process-title" ref={ref}>
      <h2 className="section__title" id="process-title">How I work</h2>
      <ol className="steps">
        {workSteps.map(([name, text], i) => (
          <li className="step" key={name} data-reveal style={{ '--i': i }}>
            <span className="step__num" aria-hidden="true">{i + 1}</span>
            <h3 className="step__name">{name}</h3>
            <p className="step__text">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  const links = [
    ['Email', `mailto:${contact.email}`, contact.email, <MailIcon key="m" />],
    ['WhatsApp', contact.whatsappUrl, contact.whatsappDisplay, <Icon key="w" name="WhatsApp" size={18} />],
    ['GitHub', contact.github, 'Mullet11', <Icon key="g" name="GitHub" size={18} />],
    ['LinkedIn', contact.linkedin, 'muhammad-rakha-athallah', <ProfileIcon key="l" />],
  ];
  return (
    <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 className="contact__title" id="contact-title">Have a project in mind?</h2>
        <p className="meta">Tell me what you want to build.</p>
      </div>
      <ul className="contact__links">
        {links.map(([label, href, detail, icon]) => (
          <li key={label}>
            <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
              <span className="contact__label">{icon}{label}</span>
              <span className="meta">{detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [openId, setOpenId] = useState(projects[0].id);

  // When a visitor opens a project, bring its row and screenshots to the top of the screen.
  // The effect runs after the previous panel has closed, so the position is already correct.
  // Smooth or instant follows the CSS scroll-behavior (instant with reduced motion), and
  // scroll-padding-top keeps the row clear of the sticky header.
  const [scrollRequest, setScrollRequest] = useState(null);
  const openProject = useCallback((id) => {
    setOpenId(id);
    setScrollRequest({ id });
  }, []);
  useEffect(() => {
    if (scrollRequest) document.getElementById(`project-${scrollRequest.id}`)?.scrollIntoView({ block: 'start' });
  }, [scrollRequest]);

  return (
    <>
      <a className="skip" href="#work">Skip to selected work</a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work openId={openId} setOpenId={setOpenId} openProject={openProject} />
        <About showProject={openProject} />
        <HowIWork />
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
