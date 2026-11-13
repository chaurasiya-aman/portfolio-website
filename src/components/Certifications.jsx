import { useEffect, useRef } from "react";
import "./Certifications.css";

export default function Certifications({ certifications }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) ref.current?.classList.add("certs--visible");
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" className="certs" ref={ref}>
      <div className="container">
        <div className="certs__header">
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Courses and credentials supporting my development journey.</p>
        </div>
        <div className="certs__grid">
          {certifications.map((cert) => {
            const content = <>
              <div className="cert-card__icon" style={{ background: `${cert.color}18`, color: cert.color }}>{cert.icon}</div>
              <div className="cert-card__body">
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <div className="cert-card__meta"><span className="cert-card__date">{cert.date}</span><span className="cert-card__id">ID: {cert.credentialId}</span></div>
              </div>
              {cert.link !== "#" && <span className="cert-card__arrow" aria-hidden="true">↗</span>}
              <span className="cert-card__bar" style={{ background: cert.color }} />
            </>;
            return cert.link !== "#" ? (
              <a key={cert.title} href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-card">{content}</a>
            ) : (
              <article key={cert.title} className="cert-card">{content}</article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
