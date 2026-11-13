import { useEffect, useRef } from "react";
import {
  FaLaptopCode,
  FaCode,
  FaPalette,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa";
import "./Skills.css";

export default function Skills({ skills }) {
  const ref = useRef(null);

  const iconMap = {
    FaLaptopCode,
    FaCode,
    FaPalette,
    FaServer,
    FaDatabase,
    FaTools,
  };
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("skills--visible");
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <div className="skills__header">
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to build fast,
            reliable, and beautiful products.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon];

            return (
              <div
                key={group.category}
                className="skills__card"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="skills__card-header">
                  <span className="skills__icon">
                    {Icon && <Icon className="skills__icon-svg" />}
                  </span>

                  <h3 className="skills__category">{group.category}</h3>
                </div>

                <ul className="skills__items">
                  {group.items.map((item) => (
                    <li key={item} className="skills__item">
                      <span className="skills__dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
