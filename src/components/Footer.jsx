import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ info }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <a href="#hero" className="footer__logo">
            <span className="footer__logo-mark" aria-hidden="true">
              {info.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}
            </span>
            <span className="footer__logo-name">{info.name}</span>
          </a>
          <p className="footer__tagline">{info.role} · Based in {info.location}</p>
        </div>
        <nav className="footer__nav" aria-label="Footer navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="footer__socials">
          <a href={info.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={`mailto:${info.email}`} aria-label="Email">Email</a>
        </div>
        <p className="footer__copy">© {year} {info.name}</p>
      </div>
    </footer>
  );
}
