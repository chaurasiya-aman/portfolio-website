import { useEffect, useRef, useState } from "react";
import "./Projects.css";

export default function Projects({ projects }) {
  const ref = useRef(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          ref.current?.classList.add("projects--visible");
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered =
    filter === "Featured"
      ? projects.filter((project) => project.featured)
      : projects;

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <div className="projects__header">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-subtitle">
            A collection of web applications, tools, and development projects
            built using modern technologies.
          </p>
        </div>

        <div className="projects__filters" aria-label="Filter projects">
          {["All", "Featured"].map((tag) => (
            <button
              key={tag}
              className={`projects__filter-btn ${filter === tag ? "active" : ""}`}
              aria-pressed={filter === tag}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project, i) => (
            <article
              key={project.title}
              className={`project-card ${project.featured ? "project-card--featured" : ""}`}
              style={{ "--project-accent": project.accent, transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-card__top">
                <div className="project-card__icons">
                  <span className="project-card__eyebrow">{project.featured ? "Featured" : "Project"}</span>
                  <div
                    className="project-card__dot"
                    style={{ background: project.accent }}
                  />
                </div>
                <div className="project-card__links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                      aria-label={`${project.title} source code on GitHub`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="project-card__tag"
                    style={{
                      color: project.accent,
                      background: `${project.accent}14`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
