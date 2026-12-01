import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Contact.css";

export default function Contact({ info }) {
  const ref = useRef(null);
  const [copyState, setCopyState] = useState("Copy email");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) ref.current?.classList.add("contact--visible");
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopyState("Copied");
      window.setTimeout(() => setCopyState("Copy email"), 1800);
    } catch {
      setCopyState("Select the email to copy");
    }
  };

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container section-content contact__inner">
        <div className="contact__left">
          <p className="section-label">Get in touch</p>
          <h2 className="section-title">Have a project in mind?</h2>
          <p className="contact__sub">I’m open to opportunities and thoughtful collaborations. Send me a note and I’ll get back to you.</p>
          <div className="contact__info-list">
            <div className="contact__info-item">
              <span className="contact__info-icon"><MdEmail aria-hidden="true" /></span>
              <div className="contact__info-copy">
                <span className="contact__info-label">Email</span>
                <a className="contact__info-value" href={`mailto:${info.email}`}>{info.email}</a>
              </div>
              <button className="contact__copy" onClick={copyEmail} type="button">{copyState}</button>
            </div>
            <a className="contact__info-item" href={info.github} target="_blank" rel="noopener noreferrer">
              <span className="contact__info-icon"><FaGithub aria-hidden="true" /></span>
              <div className="contact__info-copy"><span className="contact__info-label">GitHub</span><span className="contact__info-value">Explore my repositories</span></div>
              <span className="contact__external" aria-hidden="true">↗</span>
            </a>
            <a className="contact__info-item" href={info.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="contact__info-icon"><FaLinkedin aria-hidden="true" /></span>
              <div className="contact__info-copy"><span className="contact__info-label">LinkedIn</span><span className="contact__info-value">Connect professionally</span></div>
              <span className="contact__external" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <aside className="contact__panel">
          <span className="contact__panel-kicker">Let’s make it useful</span>
          <h3>Good work starts with a conversation.</h3>
          <p>Tell me what you’re working on, what’s tricky, or what you’d like to build next.</p>
          <a className="contact__submit" href={`mailto:${info.email}?subject=${encodeURIComponent("Let's work together")}`}>
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
          <span className="contact__panel-note">Opens your email app</span>
        </aside>
      </div>
    </section>
  );
}
