import { useEffect, useRef, useState } from "react";
import "./Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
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
    { label: "Email", href: `mailto:${info.email}`, icon: <MdEmail /> },
  ];

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero__grid" aria-hidden />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for work
          </div>

          <h1 className="hero__name">
            Hi, I'm <em>{info.name.split(" ")[0]}</em>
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
                fetchPriority="high"
              />
            </div>

            <div className="hero__float-card hero__float-card--1">
              <span className="hero__float-icon">💻</span>
              <div>
                <div className="hero__float-title">Full Stack</div>
                <div className="hero__float-sub">MERN Developer</div>
              </div>
            </div>

            <div className="hero__float-card hero__float-card--2">
              <span className="hero__float-icon">🚀</span>
              <div>
                <div className="hero__float-title">Projects</div>
                <div className="hero__float-sub">TravelNest</div>
                <div className="hero__float-sub">eKart</div>
              </div>
            </div>

            <div className="hero__float-card hero__float-card--3">
              <span className="hero__float-icon">🧠</span>
              <div>
                <div className="hero__float-title">DSA</div>
                <div className="hero__float-sub">C++ Practice</div>
              </div>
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
