import React, { useEffect, useRef } from "react";
import "./Certifications.css";

export default function Certifications() {
  const ref = useRef(null);

  const certifications = [
    {
      title: "L&T EduTech Certification",
      issuer: "Larsen & Toubro (L&T)",
      date: "2025",
      credentialId: "LTE/EI/1000",
      link: "https://drive.google.com/file/d/1-7LnYRadugnfGqGoeyWaE-PhcqSL6siy/view",
      color: "#4f46e5",
      icon: "🎓",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add("certs--visible");
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" className="certs" ref={ref}>
      <div className="container">
        <div className="certs__header">
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Industry-recognized certification validating my technical and
            professional skills.
          </p>
        </div>

        <div className="certs__grid">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card"
            >
              <div
                className="cert-card__icon"
                style={{
                  background: `${cert.color}18`,
                  color: cert.color,
                }}
              >
                {cert.icon}
              </div>

              <div className="cert-card__body">
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>

                <div className="cert-card__meta">
                  <span className="cert-card__date">{cert.date}</span>
                  <span className="cert-card__id">
                    ID: {cert.credentialId}
                  </span>
                </div>
              </div>

              <div className="cert-card__arrow">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5v6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div
                className="cert-card__bar"
                style={{ background: cert.color }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}