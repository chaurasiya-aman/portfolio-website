import { useEffect, useRef, useState } from "react";
import "./Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiLeetcode } from "react-icons/si";
import profileImg from "../assets/profile.jpeg";

export default function Hero({ info }) {
  const heroRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          heroRef.current?.classList.add("hero--visible");
        }
      },
      { threshold: 0.1 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!info.roles?.length) return undefined;
    const role = info.roles[roleIndex % info.roles.length];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedMotionTimeout = window.setTimeout(() => setTypedRole(role), 0);
      return () => window.clearTimeout(reducedMotionTimeout);
    }
    let position = 0;
    let deleting = false;
    let timeout;
    const type = () => {
      position += deleting ? -1 : 1;
      setTypedRole(role.slice(0, position));
      if (position === role.length) {
        deleting = true;
        timeout = window.setTimeout(type, 1450);
      } else if (position === 0 && deleting) {
        setRoleIndex((index) => (index + 1) % info.roles.length);
      } else {
        timeout = window.setTimeout(type, deleting ? 34 : 68);
      }
    };
    timeout = window.setTimeout(type, 250);
    return () => window.clearTimeout(timeout);
  }, [info.roles, roleIndex]);

  const socials = [
    { label: "GitHub", href: info.github, icon: <FaGithub /> },
    { label: "LinkedIn", href: info.linkedin, icon: <FaLinkedin /> },
    { label: "LeetCode", href: info.leetcode, icon: <SiLeetcode /> },
    { label: "Email", href: `mailto:${info.email}`, icon: <MdEmail /> },
  ];

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero__grid" aria-hidden />
      <svg className="hero__ribbons" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hero-ribbon-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#b744ff" />
            <stop offset="48%" stopColor="#e54ec4" />
            <stop offset="100%" stopColor="#16d9ee" />
          </linearGradient>
          <filter id="hero-ribbon-glow" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="6" result="softGlow" />
            <feMerge><feMergeNode in="softGlow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g className="hero__ribbon-glow" filter="url(#hero-ribbon-glow)">
          <path d="M-90 790 C190 710 430 600 625 420 S930 245 1150 355" />
          <path d="M150 950 C380 740 515 620 680 405 S960 250 1280 350" />
          <path d="M500 960 C650 755 740 615 770 425 S970 270 1450 430" />
          <path d="M900 970 C825 740 760 610 820 440 S1040 300 1500 620" />
          <path d="M1460 800 C1230 690 1025 555 875 410 S1080 285 1510 330" />
          <path d="M-70 675 C250 650 465 530 640 390 S945 300 1130 365" />
        </g>
        <g className="hero__ribbon-lines">
          <path d="M-90 790 C190 710 430 600 625 420 S930 245 1150 355" />
          <path d="M150 950 C380 740 515 620 680 405 S960 250 1280 350" />
          <path d="M500 960 C650 755 740 615 770 425 S970 270 1450 430" />
          <path d="M900 970 C825 740 760 610 820 440 S1040 300 1500 620" />
          <path d="M1460 800 C1230 690 1025 555 875 410 S1080 285 1510 330" />
          <path d="M-70 675 C250 650 465 530 640 390 S945 300 1130 365" />
        </g>
      </svg>

      <div className="container section-content hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for new projects
          </div>

          <h1 className="hero__name">
            Hi, I'm <em>{info.name}</em>
          </h1>

          <h2 className="hero__role">{info.role}</h2>
          <p className="hero__typed" aria-hidden="true">{typedRole}<span className="hero__type-caret" /></p>

          <p className="hero__bio">{info.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              View My Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href={`mailto:${info.email}`}
              className="hero__btn hero__btn--ghost"
            >
              Get In Touch
            </a>
            <a href="/Aman-Chaurasiya-Resume.pdf" className="hero__btn hero__btn--resume" download>
              Download Resume
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 10.5v2A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5v-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="hero__socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar-wrap">
            <div className="hero__avatar-ring"></div>

            <div className="hero__avatar">
              <img
                src={profileImg}
                alt="Aman Chaurasiya"
                className="hero__profile"
                fetchpriority="high"
              />
            </div>

          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 4v12M5 11l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
