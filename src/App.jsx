import { useEffect, useRef, useState } from 'react';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { projects, featuredIds, projectCategories } from './data/projects';
import headshot from './assets/img/Headshot.png';
import resume from './assets/Nicholas_Decinto_Resume.pdf';

const contact = {
  email: 'nicholasd456789@gmail.com',
  github: 'https://github.com/NickD456',
  linkedin: 'https://www.linkedin.com/in/nick-decinto/',
};

function Out({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

function RouteEffects() {
  const { pathname } = useLocation();
  const lastTrackedPath = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const p = projects.find(project => pathname === '/projects/' + project.id);
    const titles = { '/about': 'About', '/experience': 'Experience', '/projects': 'Projects' };
    document.title = (p?.name || titles[pathname] || 'Software Developer') + ' | Nicholas Decinto';

    // HashRouter changes routes without reloading the HTML.
    const path = window.location.pathname + '#' + pathname;
    const script = document.getElementById('goatcounter-script');
    const trackPage = () => {
      if (typeof window.goatcounter?.count !== 'function' || lastTrackedPath.current === path) return;
      window.goatcounter.count({ path, title: document.title });
      lastTrackedPath.current = path;
    };

    // Count the initial page and each route change, even if analytics loads late.
    if (typeof window.goatcounter?.count === 'function') trackPage();
    else script?.addEventListener('load', trackPage, { once: true });

    return () => script?.removeEventListener('load', trackPage);
  }, [pathname]);

  useEffect(() => {
    // Delegation covers links on every page, including dynamically rendered projects.
    const trackClick = (e) => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const link = e.target?.closest?.('a[href]');
      if (!link || typeof window.goatcounter?.count !== 'function') return;

      const url = new URL(link.href, window.location.href);
      let path, title;

      if (url.href === new URL(resume, window.location.href).href) {
        path = 'click-resume';
        title = 'Resume PDF link clicked';
      } else if (url.hostname === 'github.com' || url.hostname === 'www.github.com') {
        path = 'click-github';
        title = 'GitHub link clicked';
      } else if (url.hostname === 'linkedin.com' || url.hostname === 'www.linkedin.com') {
        path = 'click-linkedin';
        title = 'LinkedIn link clicked';
      } else if (url.protocol === 'mailto:') {
        path = 'click-email';
        title = 'Email link clicked';
      } else if (url.origin === window.location.origin && url.pathname.startsWith('/Sorting-Algorithm-Visualizer/')) {
        path = 'click-sorting-demo';
        title = 'Sorting visualizer demo link clicked';
      }

      if (path) window.goatcounter.count({ path, title, event: true, no_session: true });
    };

    document.addEventListener('click', trackClick);
    document.addEventListener('auxclick', trackClick);
    return () => {
      document.removeEventListener('click', trackClick);
      document.removeEventListener('auxclick', trackClick);
    };
  }, []);

  return null;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return <header className="site-header">
    <nav className="nav wrap" aria-label="Main navigation">
      <Link className="identity" to="/" aria-label="Nicholas Decinto, home">
        <span className="mark">ND<span>.</span></span><span className="nav-name">Nicholas Decinto</span>
      </Link>
      <button className="mobile-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-menu">{open ? 'Close' : 'Menu'}</button>
      <div id="nav-menu" className={'nav-menu ' + (open ? 'open' : '')}>
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/projects" className={() => pathname.startsWith('/projects') ? 'active' : ''} onClick={() => setOpen(false)}>Projects</NavLink>
        <NavLink to="/experience" onClick={() => setOpen(false)}>Experience</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <a className="nav-resume" href={resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <div><strong>Get in touch</strong><p>{contact.email}</p></div>
      <div className="footer-links">
        <a href={'mailto:' + contact.email}>Email</a>
        <Out href={contact.linkedin}>LinkedIn</Out>
        <Out href={contact.github}>GitHub</Out>
      </div>
      <small>© {new Date().getFullYear()} Nicholas Decinto</small>
    </div>
  </footer>;
}

function Tags({ tags }) {
  return <ul className="tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

function Diagram({ diagram, compact = false }) {
  if (diagram.matrix) return <div className={'diagram ' + (compact ? 'diagram-compact' : '')}>
    <div className="diagram-label">Build deliverables</div>
    <div className="matrix" aria-label="Two content conditions across two platforms">
      <div></div><strong>Quest 3</strong><strong>Desktop</strong>
      <span>Narrative</span><div className="matrix-cell">VR</div><div className="matrix-cell">WASD</div>
      <span>Informative</span><div className="matrix-cell">VR</div><div className="matrix-cell">WASD</div>
    </div>
  </div>;
  return <div className={'diagram ' + (compact ? 'diagram-compact' : '')}>
    <div className="diagram-label">{diagram.label}</div>
    <div className="diagram-steps">
      {diagram.steps.map((step, i) => <div className="step-wrap" key={step}>
        {i > 0 && <span className="connector" aria-hidden="true">→</span>}
        <span className="diagram-step">{step}</span>
      </div>)}
    </div>
  </div>;
}

function ProjectVisual({ project, compact = false }) {
  return <div className={'project-visual accent-' + project.color}>
    {project.image
      ? <img src={project.image} alt={project.name + ' project screenshot'} loading={compact ? 'lazy' : 'eager'} />
      : <Diagram diagram={project.diagram} compact={compact} />}
  </div>;
}

function ProjectCard({ project }) {
  return <article className={'project-card accent-' + project.color}>
    <Link to={'/projects/' + project.id} className="card-image-link" aria-label={'Read ' + project.name + ' case study'}>
      <ProjectVisual project={project} compact />
    </Link>
    <div className="project-card-body">
      <div className="eyebrow project-category">{project.type} <span>·</span> {project.date}</div>
      <h3><Link to={'/projects/' + project.id}>{project.name}</Link></h3>
      <p className="card-role">{project.role.split(' · ')[0]}</p>
      <p className="card-summary">{project.intro}</p>
      <Tags tags={project.tags.slice(0, 4)} />
      <Link className="text-link card-bottom" to={'/projects/' + project.id}>View project <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}

// A small star field that stays behind the hero and respects reduced-motion preferences.
function StarField({ subtle = false }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, width = 0, height = 0, stars = [], visible = true, lastTime = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      // Stable, deterministic stars: resizing doesn't cause an entirely new sky.
      stars = Array.from({ length: Math.min(230, Math.max(90, Math.floor(width * height / 3800))) }, (_, i) => {
        const rand = n => { const x = Math.sin((i + 1) * n) * 43758.5453; return x - Math.floor(x); };
        return { x: rand(12.9898) * width, y: rand(78.233) * height, r: .35 + rand(30.27) * 1.15, a: .12 + rand(91.73) * .7, phase: rand(4.53) * 6.28 };
      });
      draw(0);
    };
    const draw = time => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const alpha = motion.matches || subtle ? star.a : star.a * (.82 + .18 * Math.sin(time / 1800 + star.phase));
        ctx.beginPath(); ctx.fillStyle = 'rgba(208,224,255,' + alpha + ')';
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const animate = time => {
      if (visible && !motion.matches && time - lastTime > 40) { draw(time); lastTime = time; }
      frame = requestAnimationFrame(animate);
    };
    const observer = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true; });
    observer.observe(canvas); intersection.observe(canvas); resize();
    if (!subtle) frame = requestAnimationFrame(animate);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); };
  }, [subtle]);
  return <canvas className={subtle ? "stars page-stars" : "stars"} ref={canvasRef} aria-hidden="true" />;
}

function PageStars() {
  const { pathname } = useLocation();
  return pathname === "/" ? null : <StarField subtle />;
}

function OrbitMap() {
  const satellites = [
    {id:'milksong',name:'MilkSong',tech:'C++ / EnTT',position:'orbit-top'},
    {id:'sorting-visualizer',name:'Sorting Visualizer',tech:'JavaScript',position:'orbit-left'},
    {id:'rpg-lite',name:'RPGLite',tech:'Godot',position:'orbit-bottom'},
  ];
  return <div className="orbit-map" aria-label="Featured projects">
    <div className="orbit-haze" aria-hidden="true"></div>
    <div className="orbit-line orbit-one" aria-hidden="true"></div>
    <div className="orbit-line orbit-two" aria-hidden="true"></div>
    <div className="orbit-line orbit-three" aria-hidden="true"></div>
    <div className="orbit-tracer orbit-tracer-one" aria-hidden="true"><i></i></div>
    <div className="orbit-tracer orbit-tracer-two" aria-hidden="true"><i></i></div>
    <div className="orbit-core"><img src={headshot} alt="Nicholas Decinto" /></div>
    {satellites.map(s => {
      const project = projects.find(p => p.id === s.id);
      return <Link key={s.id} className={'orbit-project ' + s.position + ' accent-' + project.color} to={'/projects/' + s.id} aria-label={'Open ' + project.name + ' case study'}>
        <span className="orbit-planet">
          {project.image ? <img src={project.image} alt="" /> : <span className="combat-orb" aria-hidden="true"><span></span><span></span><span></span></span>}
        </span>
        <span className="orbit-label"><strong>{s.name}</strong><small>{s.tech}</small></span>
      </Link>;
    })}
  </div>;
}

function Home() {
  const featured = featuredIds.map(id => projects.find(p => p.id === id));
  return <main id="main" className="home-page">
    <div className="hero-scene">
      <StarField />
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="hero-greeting">Hey, I'm</p>
          <h1>Nicholas<br />Decinto<span className="hero-dot">.</span></h1>
          <p className="hero-lead">Software Developer</p>
          <p className="hero-text">I like building things and figuring out how they work. Most of my experience is in C#, C++ and Unity, from gameplay systems to VR research and training simulations.</p>
          <div className="actions"><Link className="button primary" to="/projects">View my work <span aria-hidden="true">→</span></Link><a className="button secondary" href={resume} target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a></div>
          <div className="hero-social"><Out href={contact.github}>GitHub</Out><Out href={contact.linkedin}>LinkedIn</Out><a href={'mailto:' + contact.email}>Email</a></div>
        </div>
        <OrbitMap />
      </section>
    </div>
    <div className="proof-strip">
      <div className="wrap proof-inner">
        <div><span className="proof-title">SUNY Polytechnic Institute</span><span>B.S. Interactive Media & Game Design · CS minor</span></div>
        <div><span className="proof-title">3.98 / 4.00</span><span>GPA · Summa Cum Laude</span></div>
        <div><span className="proof-title">New York, USA</span><span>Open to relocation</span></div>
      </div>
    </div>
    <section className="wrap section">
      <div className="section-heading"><div><h2>Featured projects</h2><p>A few of my favorite projects and the problems I solved while making them.</p></div><Link className="text-link" to="/projects">All projects <span aria-hidden="true">→</span></Link></div>
      <div className="projects-grid home-projects-grid">{featured.map(p => <ProjectCard key={p.id} project={p} />)}</div>
    </section>
    <section className="wrap section home-experience">
      <div><h2>My experience</h2><p>I've worked on VR research, a training simulator and a contract project. Here’s where I’ve put my development skills to use.</p><Link className="text-link" to="/experience">View experience <span aria-hidden="true">→</span></Link></div>
      <div className="experience-preview">
        {experience.slice(0,3).map(e => <div key={e.title}><div className="eyebrow">{e.date}</div><h3>{e.title}</h3><p>{e.org}</p></div>)}
      </div>
    </section>
  </main>;
}

function ProjectsPage() {
  const [category, setCategory] = useState('All projects');
  const visible = category === 'All projects' ? projects : projects.filter(p => p.type === category);
  return <main id="main" className="wrap section page">
    <header className="page-heading"><h1>Projects</h1><p>Here’s what I’ve worked on. Each project has a closer look at the code, the problems I ran into, and the parts I was responsible for.</p></header>
    <div className="filters" role="group" aria-label="Filter projects">
      {projectCategories.map(c => <button key={c} type="button" aria-pressed={c === category} className={c === category ? 'selected' : ''} onClick={() => setCategory(c)}>{c}</button>)}
    </div>
    <p className="result-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
    <div className="projects-grid">{visible.map(p => <ProjectCard key={p.id} project={p} />)}</div>
  </main>;
}

function Media({ items }) {
  return items?.map((item, i) => <figure className="case-media" key={i}>
    {item.type === 'video' ? <video src={item.src} controls playsInline preload="metadata" aria-label={item.caption}/> : <img src={item.src} alt={item.caption} loading="lazy" />}
    <figcaption>{item.caption}</figcaption>
  </figure>);
}

function CaseStudy() {
  const { id } = useParams();
  const p = projects.find(project => project.id === id);
  if (!p) return <main id="main" className="wrap page section"><h1>Project not found</h1><Link className="text-link" to="/projects">Return to projects →</Link></main>;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({block:'start',behavior:'smooth'});
  return <main id="main" className={'case-page accent-' + p.color}>
    <header className="wrap case-header">
      <Link className="back-link" to="/projects"><span aria-hidden="true">←</span> All projects</Link>
      <div className="case-hero">
        <div>
          <p className="eyebrow">{p.type} · {p.date}</p>
          <h1>{p.name}</h1>
          <p className="case-subtitle">{p.title}</p>
          <p className="case-intro">{p.intro}</p>
          <Tags tags={p.tags} />
          {p.links && <div className="actions">{p.links.map((l,i) => <Out key={l.url} className={'button ' + (i === 0 ? 'primary' : 'secondary')} href={l.url}>{l.label}</Out>)}</div>}
        </div>
        <ProjectVisual project={p} />
      </div>
      <div className="case-facts">
        <div><span>My role</span><strong>{p.role}</strong></div>
        <div><span>Team / client</span><strong>{p.team}</strong></div>
        <div><span>Development period</span><strong>{p.date}</strong></div>
      </div>
    </header>
    <div className="wrap case-layout">
      <aside className="case-rail">
        <div className="rail-sticky">
          <span className="eyebrow">On this page</span>
          {['Overview','What I worked on',...p.sections.map(s=>s.title),'Outcome','What I would do differently'].map((title,index)=><button key={title} onClick={()=>scrollTo('section-'+index)} className="rail-link">{title}</button>)}
          {p.links && <div className="rail-source">{p.links.map(l=><Out key={l.url} href={l.url}>{l.label}</Out>)}</div>}
        </div>
      </aside>
      <article className="case-article">
        <section id="section-0" className="article-section">
          <h2>Overview</h2>
          <p>{p.context}</p>
          {p.highlights?.length > 0 && <div className={p.highlights.length === 1 ? "metrics metrics-single" : "metrics"} style={{gridTemplateColumns: 'repeat('+p.highlights.length+', minmax(0,1fr))'}}>{p.highlights.map(h=><div key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>)}</div>}
          {p.note && <p className="case-note">{p.note}</p>}
        </section>
        <section id="section-1" className="article-section ownership">
          <h2>What I worked on</h2><ul>{p.ownership.map(o=><li key={o}>{o}</li>)}</ul>
        </section>
        {p.sections.map((s,i)=><section id={'section-'+(i+2)} key={s.title} className="article-section">
          <h2>{s.title}</h2>
          {s.paragraphs.map((para,index)=><p key={index}>{para}</p>)}
          {s.list && <ul className="article-list">{s.list.map(li=><li key={li}>{li}</li>)}</ul>}
          {s.diagram && <Diagram diagram={s.diagram} />}
          {s.code && <figure className="code-block"><div className="code-heading"><span>{s.code.language}</span><span>{s.code.caption}</span></div><pre><code>{s.code.text}</code></pre></figure>}
          <Media items={s.media} />
          {s.evidence && <div className="evidence"><span>Related commits</span>{s.evidence.map(l=><Out key={l.url} href={l.url}>{l.label}</Out>)}</div>}
        </section>)}
        <section id={'section-'+(p.sections.length+2)} className="article-section"><h2>Outcome</h2><p>{p.outcome}</p><Media items={p.media}/></section>
        <section id={'section-'+(p.sections.length+3)} className="article-section retrospective"><h2>What I would do differently</h2><p>{p.reflection}</p></section>
        <div className="case-end"><Link className="text-link" to="/projects">← All projects</Link><Link className="text-link" to={'/projects/'+next.id}>Next: {next.name} →</Link></div>
      </article>
    </div>
  </main>;
}

const experience = [
  {title:'Unity / VR Developer (Contract)',org:'Independent contract · Academic research',date:'Oct – Dec 2026',location:'',tags:['Unity','C#','Meta XR SDK','Quest 3'],bullets:['Developed a participant training experience and modified an existing educational museum for two research conditions.','Delivered four builds spanning Quest 3 and non-VR desktop environments.','Implemented researcher requirements, tested on target hardware and addressed application and device issues.'],project:'vr-museum-contract'},
  {title:'Game Engineering Intern',org:'Sports Media Inc.',date:'Jun – Aug 2025',location:'Denver, CO',tags:['C++','Unreal Engine 4','Git','Blueprints'],bullets:['Developed C++ player mechanics and collision systems for a specialized training simulator.','Designed and implemented an interactive UI system in Unreal Engine.','Collaborated with engineers, designers and artists in a shared Git codebase.']},
  {title:'Research Assistant (Software / VR Development)',org:'SUNY Polytechnic Institute',date:'Feb 2024 – May 2025',location:'Utica, NY',tags:['Unity','C#','VR','CAD integration'],bullets:['Developed three interactive VR simulations for research and training applications.','Converted CAD models into engine-compatible assets, configured collisions and tested headset interactions.','Worked with faculty to implement educational and engineering requirements.'],project:'engineering-vr'},
];
const additional = [
  {title:'Associate',org:'Walmart',date:'Oct 2026 – Present',details:'Retail operations and inventory handling.'},
  {title:'Team Lead',org:'Panera Bread',date:'Aug 2022 – Jul 2026',details:'Trained team members, managed inventory and helped develop a new guest experience position.'},
  {title:'Corps Member',org:'AmeriCorps NCCC',date:'Nov 2021 – Aug 2022',details:'Led donations for Afghan resettlement in Colorado and supported food security, refugee education and public trail-building projects.'},
];

function Experience() {
  return <main id="main" className="wrap section page">
    <header className="page-heading"><h1>Experience</h1><p>My work in software development, research and beyond.</p></header>
    <div className="timeline">
      {experience.map(e=><article className="timeline-item" key={e.title}>
        <div className="timeline-date">{e.date}{e.location && <span>{e.location}</span>}</div>
        <div className="timeline-content"><h2>{e.title}</h2><p className="org">{e.org}</p><ul>{e.bullets.map(b=><li key={b}>{b}</li>)}</ul><Tags tags={e.tags}/>{e.project && <Link className="text-link" to={'/projects/'+e.project}>Read related case study →</Link>}</div>
      </article>)}
    </div>
    <section className="other-experience"><h2>Additional experience</h2>{additional.map(e=><article className="additional-item" key={e.title}><div><h3>{e.title} · {e.org}</h3><p>{e.details}</p></div><span>{e.date}</span></article>)}</section>
  </main>;
}

function About() {
  const skills = [
    {title:'Programming',items:['C#','C++','Java','JavaScript','Python','SQL','GDScript']},
    {title:'Real-time development',items:['Unity','Unreal Engine','Godot','Raylib','EnTT','Unity XR / Meta XR']},
    {title:'Tools and technologies',items:['Git','CMake','HTML / CSS','PostgreSQL','Blender','Revit / SolidWorks asset workflows']},
  ];
  return <main id="main" className="wrap section page">
    <header className="page-heading"><h1>About me</h1></header>
    <div className="about-grid">
      <div className="about-image"><img src={headshot} alt="Nicholas Decinto" /></div>
      <div className="about-content"><h2>Hi, I'm Nick.</h2><p>I graduated from SUNY Polytechnic Institute in 2025 with a degree in Interactive Media & Game Design and a minor in Computer Science.</p><p>I started out making games, but the programming side has always been what interests me most. I like working on the systems behind the scenes, whether that means implementing combat, debugging a physics problem or getting a VR application to work on a headset.</p><p>I'm currently looking for a junior software development role. I'm open to different industries and tech stacks, and I'm always interested in learning something new.</p><div className="actions"><a className="button primary" href={resume} target="_blank" rel="noreferrer">View resume ↗</a><Link to="/projects" className="button secondary">See my work →</Link></div></div>
    </div>
    <section className="section skills-section"><h2>Technical skills</h2><div className="skills-grid">{skills.map(s=><article key={s.title} className="skill-card"><h3>{s.title}</h3><Tags tags={s.items}/></article>)}</div></section>
    <section className="education-detail"><p className="eyebrow">Education</p><h2>SUNY Polytechnic Institute</h2><p>B.S. Interactive Media and Game Design · Minor in Computer Science</p><p>December 2025 · GPA 3.98/4.00 · Summa Cum Laude</p></section>
  </main>;
}

export default function App() {
  return <HashRouter>
    <RouteEffects />
    <a href="#main" className="skip-link" onClick={e=>{e.preventDefault(); const main=document.getElementById('main'); if(main){main.tabIndex=-1;main.focus();}}}>Skip to content</a>
    <PageStars />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/projects" element={<ProjectsPage/>}/>
      <Route path="/projects/:id" element={<CaseStudy/>}/>
      <Route path="/experience" element={<Experience/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="*" element={<main id="main" className="wrap page section"><h1>Page not found</h1><Link className="text-link" to="/">Return home →</Link></main>}/>
    </Routes>
    <Footer />
  </HashRouter>;
}
