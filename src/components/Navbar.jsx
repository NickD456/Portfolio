import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../Styles/Navbar.css";
import Resume from "../assets/Nicholas_Decinto_Resume.pdf";

const links = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/experience", label: "Experience" },
    { to: "/about", label: "About" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const menuButton = useRef(null);
    const nav = useRef(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (event) => {
            if (event.key === "Escape") {
                setOpen(false);
                menuButton.current?.focus();
            }
        };
        const onOutside = (event) => {
            if (!nav.current?.contains(event.target)) setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onOutside);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onOutside);
        };
    }, [open]);

    return (
        <nav ref={nav} className={`orb-nav${open ? " orb-nav-open" : ""}`} aria-label="Main navigation">
            <Link to="/" className="orb-nav-brand" aria-label="Nicholas Decinto, home" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
                    <circle cx="18" cy="18" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <ellipse cx="18" cy="18" rx="17" ry="5.5" transform="rotate(-37 18 18)" fill="none" stroke="currentColor" strokeWidth="1.1" />
                    <circle cx="26" cy="7.5" r="2" fill="currentColor" />
                </svg>
                <span>ND<span className="orb-nav-dot">.</span></span>
            </Link>
            <button type="button" ref={menuButton} className="orb-nav-toggle" aria-expanded={open} aria-controls="orb-nav-links" onClick={() => setOpen(v => !v)}>
                <span>{open ? "Close" : "Menu"}</span>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
                </svg>
            </button>
            <ul id="orb-nav-links" className="orb-nav-links">
                {links.map(({ to, label }) => (
                    <li key={to}>
                        <NavLink to={to} end={to === "/"} className={({ isActive }) => `orb-nav-link${isActive ? " orb-nav-active" : ""}`} onClick={() => setOpen(false)}>{label}</NavLink>
                    </li>
                ))}
                <li className="orb-nav-resume-item">
                    <a href={Resume} target="_blank" rel="noopener noreferrer" className="orb-nav-resume" onClick={() => setOpen(false)}>
                        Resume <span aria-hidden="true">↗</span><span className="orb-nav-sr"> (opens in a new tab)</span>
                    </a>
                </li>
            </ul>
        </nav>
    );
}
