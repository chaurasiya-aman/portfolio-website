import { useEffect, useRef } from "react";
import { FaGraduationCap } from "react-icons/fa";
import "./Education.css";

export default function Education({ education }) {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) section.classList.add("education--visible");
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container section-content">
        <header className="education__header">
          <p className="section-label">Education</p>
          <h2 className="section-title">Building a strong foundation.</h2>
          <p className="section-subtitle">My academic path in computer science and engineering.</p>
        </header>

        <article className="education__entry">
          <div className="education__mark" aria-hidden="true"><FaGraduationCap /></div>
          <div className="education__details">
            <p className="education__university">{education.university}</p>
            <h3>{education.degree}</h3>
            <p className="education__institution">{education.institution}</p>
          </div>
          <p className="education__dates">{education.dates}</p>
        </article>
      </div>
    </section>
  );
}
