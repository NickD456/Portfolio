import { Link } from "react-router-dom";
import "../Styles/Footer.css";
import Resume from "../assets/Nicholas_Decinto_Resume.pdf";

export default function Footer() {
    return (
        <footer className="orb-footer">
            <div className="orb-footer-inner">
                <div className="orb-footer-main">
                    <div>
                        <Link to="/" className="orb-footer-name">Nicholas Decinto<span>.</span></Link>
                        <p>Gameplay &amp; Software Programmer</p>
                    </div>
                    <div className="orb-footer-contact">
                        <h2>Contact</h2>
                        <div className="orb-footer-links">
                            <a href="mailto:NicholasD456789@gmail.com">Email <span aria-hidden="true">↗</span></a>
                            <a href="https://linkedin.com/in/nick-decinto/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                            <a href="https://github.com/NickD456" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                            <a href={Resume} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                </div>
                <div className="orb-footer-bottom">
                    <span>© {new Date().getFullYear()} Nicholas Decinto</span>
                    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>Back to top ↑</button>
                </div>
            </div>
        </footer>
    );
}
