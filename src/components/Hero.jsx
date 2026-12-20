import { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/Hero.css";
import Footer from "./Footer.jsx";
import Resume from "../assets/Nicholas_Decinto_Resume.pdf";
import milksongThumb from "../assets/img/portfolio/milksong/title.png";
import zombieThumb from "../assets/img/portfolio/ZombieCafePic.png";
import vrThumb from "../assets/img/portfolio/VRimg1.png";

// Deterministic star positions: no canvas or continuous JavaScript render loop.
const stars = Array.from({ length: 205 }, (_, i) => ({
    x: ((i * 137.508 + 11) % 100),
    y: ((i * i * 0.721 + i * 13.93) % 100),
    size: i % 17 === 0 ? 3 : i % 5 === 0 ? 2 : 1.2,
    opacity: 0.30 + (i % 8) * 0.09,
}));

const featuredProjects = [
    {
        id: "milksong", number: "01", title: "MilkSong",
        role: "Gameplay programming",
        description: "I worked on player movement, collision detection, melee and ranged attacks, and player upgrades for a 2D platformer.",
        image: milksongThumb, tags: ["C++", "EnTT", "Raylib"],
    },
    {
        id: "zombie-cafe", number: "02", title: "Zombie Cafe",
        role: "Unity gameplay programming",
        description: "I developed the daytime systems, including NPC spawning, drink preparation, dialogue, and survivor recruitment.",
        image: zombieThumb, tags: ["Unity", "C#", "NavMesh", "Ink"],
    },
    {
        id: "vr-museum", number: "03", title: "VR Museum",
        role: "VR development",
        description: "I worked on interactive VR simulations in Unity for academic research, including integrating CAD models into the environments.",
        image: vrThumb, tags: ["Unity", "C#", "VR"],
    },
];

function OrbitalBackdrop() {
    return (
        <div className="orb-backdrop" aria-hidden="true">
            <div className="orb-stars">
                {stars.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, opacity: s.opacity }} />)}
            </div>
            <div className="orb-planet-scene">
                <svg viewBox="0 0 800 800" className="orb-planet-art" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="orb-globe" cx="24%" cy="15%" r="87%">
                            <stop offset="0" stopColor="#96b8d5" />
                            <stop offset=".25" stopColor="#496f91" />
                            <stop offset=".49" stopColor="#243b55" />
                            <stop offset=".76" stopColor="#0e1a2b" />
                            <stop offset="1" stopColor="#060910" />
                        </radialGradient>
                        <linearGradient id="orb-shade" x1="0" y1="0" x2=".8" y2="1">
                            <stop offset="0" stopColor="#050812" stopOpacity="0" />
                            <stop offset=".55" stopColor="#050812" stopOpacity=".15" />
                            <stop offset="1" stopColor="#050812" stopOpacity=".96" />
                        </linearGradient>
                        <linearGradient id="orb-rim" x1="0" y1="0" x2="1" y2="1">
                            <stop stopColor="#d4eaff" /><stop offset=".45" stopColor="#5078aa" stopOpacity=".45" /><stop offset="1" stopColor="#0c1320" stopOpacity="0" />
                        </linearGradient>
                        <clipPath id="orb-clip"><circle cx="400" cy="400" r="266" /></clipPath>
                        <clipPath id="orb-orbit-back"><rect x="0" y="0" width="800" height="400" /></clipPath>
                        <clipPath id="orb-orbit-front"><rect x="0" y="400" width="800" height="400" /></clipPath>
                        <filter id="orb-texture" x="0" y="0" width="100%" height="100%">
                            <feTurbulence type="fractalNoise" baseFrequency=".012 .035" numOctaves="5" seed="8" />
                            <feColorMatrix type="saturate" values="0" />
                        </filter>
                    </defs>
                    <g fill="none" transform="rotate(-31 400 400)">
                        <ellipse cx="400" cy="400" rx="377" ry="109" stroke="#8eadd6" strokeOpacity=".28" />
                        <ellipse cx="400" cy="400" rx="352" ry="92" stroke="#8eadd6" strokeOpacity=".17" strokeDasharray="3 8" />
                    </g>
                    <g transform="rotate(-31 400 400)">
                        <g clipPath="url(#orb-orbit-back)">
                            <g className="orb-satellite">
                                <circle r="12" fill="#92c6ff" opacity=".16" />
                                <circle r="6.5" fill="#b7d8ff" opacity=".35" />
                                <circle r="3.8" fill="#eff7ff" />
                            </g>
                        </g>
                    </g>
                    <circle cx="400" cy="400" r="275" stroke="#6599d4" strokeWidth="10" fill="none" opacity=".12" />
                    <circle cx="400" cy="400" r="266" fill="url(#orb-globe)" />
                    <g clipPath="url(#orb-clip)">
                        <rect x="134" y="134" width="532" height="532" filter="url(#orb-texture)" opacity=".20" style={{ mixBlendMode: "soft-light" }} />
                        <path d="M85 300 Q310 190 680 325 M75 370 Q320 250 690 415 M95 450 Q340 338 710 510" stroke="#c3d7ee" strokeOpacity=".08" strokeWidth="32" fill="none" />
                        <circle cx="400" cy="400" r="266" fill="url(#orb-shade)" />
                    </g>
                    <circle cx="400" cy="400" r="266" stroke="url(#orb-rim)" strokeWidth="2" fill="none" />
                    <g fill="none" transform="rotate(-31 400 400)">
                        <path d="M23 400 A377 109 0 0 0 777 400" stroke="#a7c8ef" strokeOpacity=".45" />
                        <path d="M48 400 A352 92 0 0 0 752 400" stroke="#7a9bc7" strokeOpacity=".28" />
                        <g clipPath="url(#orb-orbit-front)">
                            <g className="orb-satellite">
                                <circle r="12" fill="#92c6ff" opacity=".16" />
                                <circle r="6.5" fill="#b7d8ff" opacity=".35" />
                                <circle r="3.8" fill="#eff7ff" />
                            </g>
                        </g>
                    </g>
                    <path d="M400 113v-15 M400 687v15 M113 400H98 M687 400h15" stroke="#93b5e8" opacity=".35" />
                </svg>
            </div>
        </div>
    );
}

export default function Hero() {
    const [motionPaused, setMotionPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    return (
        <main className={`orb-home${motionPaused ? " orb-paused" : ""}`}>
            <section className="orb-hero" aria-labelledby="orb-name">
                <OrbitalBackdrop />
                <div className="orb-inner orb-hero-inner">
                    <div className="orb-intro">
                        <p className="orb-kicker"><span className="orb-marker" /> Portfolio</p>
                        <h1 id="orb-name">Nicholas<br />Decinto<span>.</span></h1>
                        <p className="orb-lead">Gameplay &amp; Software Programmer</p>
                        <p className="orb-description">I work primarily with C++ and C# and have experience developing gameplay mechanics, combat systems, and VR simulations in Unity, Unreal Engine, and Godot. I graduated from SUNY Polytechnic Institute in 2025 with a degree in Interactive Media and Game Design and a minor in Computer Science.</p>
                        <div className="orb-actions">
                            <Link to="/projects" className="orb-btn orb-btn-primary">View projects <span aria-hidden="true">↗</span></Link>
                            <a href={Resume} target="_blank" rel="noopener noreferrer" className="orb-btn orb-btn-secondary">View Resume <span aria-hidden="true">↗</span></a>
                        </div>
                        <div className="orb-tech" aria-label="Core technologies">{["C++", "C#", "Unity", "Unreal Engine", "Godot"].map(tech => <span key={tech}>{tech}</span>)}</div>
                    </div>
                </div>
                <div className="orb-inner orb-hero-bottom">
                    <span className="orb-coordinate">ND / PORTFOLIO <span aria-hidden="true">—</span> 01</span>
                    <button type="button" className="orb-motion" aria-pressed={motionPaused} onClick={() => setMotionPaused(p => !p)}><span aria-hidden="true">{motionPaused ? "▷" : "Ⅱ"}</span> {motionPaused ? "Resume motion" : "Pause motion"}</button>
                </div>
            </section>

            <section className="orb-work orb-inner" aria-labelledby="orb-work-title">
                <header className="orb-section-head">
                    <div><p className="orb-kicker">01 / Projects</p><h2 id="orb-work-title">Featured projects</h2><p>A few of the projects I've worked on.</p></div>
                    <Link to="/projects" className="orb-text-link">All projects <span aria-hidden="true">↗</span></Link>
                </header>
                <div className="orb-projects">
                    {featuredProjects.map(project => (
                        <Link key={project.id} to="/projects" state={{ openProjectId: project.id }} className="orb-project">
                            <div className="orb-project-media"><img src={project.image} alt="" loading="lazy" /><span className="orb-project-number">PROJECT / {project.number}</span></div>
                            <div className="orb-project-body">
                                <p className="orb-project-role">{project.role}</p>
                                <h3>{project.title}</h3>
                                <p className="orb-project-summary">{project.description}</p>
                                <div className="orb-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                                <span className="orb-project-link">View project <span aria-hidden="true">↗</span></span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
}
