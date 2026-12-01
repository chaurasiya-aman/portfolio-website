import { useEffect, useRef, useState } from "react";
import "./Projects.css";

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === "left" ? "M19 12H5m7 7-7-7 7-7" : "M5 12h14m-7-7 7 7-7 7"} />
    </svg>
  );
}

export default function Projects({ projects }) {
  const ref = useRef(null);
  const touchStart = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) ref.current?.classList.add("projects--visible");
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const move = (step) => {
    setDirection(step);
    setActiveIndex((index) => (index + step + projects.length) % projects.length);
  };
  const showProject = (index) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  if (!projects.length) return null;

  const project = projects[activeIndex];
  const previous = projects[(activeIndex - 1 + projects.length) % projects.length];
  const next = projects[(activeIndex + 1) % projects.length];
  const monogram = project.title.split(/\s+/).map((word) => word[0]).join("").slice(0, 2);

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container section-content">
        <header className="projects__header">
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Projects, built with purpose.</h2>
          </div>
          <p className="section-subtitle">
            A few things I’ve designed, engineered, and brought to life.
          </p>
        </header>

        <div
          className="project-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Portfolio projects"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = event.changedTouches[0]?.clientX - touchStart.current;
            if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <div className="project-carousel__stage">
            <div className="project-deck__preview project-deck__preview--left" aria-hidden="true">
              <span>{String((activeIndex - 1 + projects.length) % projects.length + 1).padStart(2, "0")}</span>
              <h3>{previous.title}</h3>
            </div>
            <div className="project-deck__preview project-deck__preview--right" aria-hidden="true">
              <span>{String((activeIndex + 1) % projects.length + 1).padStart(2, "0")}</span>
              <h3>{next.title}</h3>
            </div>

            <article
              key={project.title}
              className={`project-card project-card--rotating ${direction > 0 ? "is-next" : "is-previous"}`}
              style={{ "--project-accent": project.accent }}
              aria-label={`Project ${activeIndex + 1} of ${projects.length}: ${project.title}`}
              aria-live="polite"
            >
              <div className="project-showcase__visual" aria-hidden="true">
                <span className="project-showcase__counter">{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <span className="project-showcase__orbit project-showcase__orbit--one" />
                <span className="project-showcase__orbit project-showcase__orbit--two" />
                <span className="project-showcase__monogram">{monogram}</span>
                <span className="project-showcase__caption">{project.featured ? "Featured project" : "Selected project"}</span>
              </div>

              <div className="project-card__body">
                <div className="project-card__top">
                  <span className="project-card__eyebrow">{project.featured ? "Featured" : "Project"}</span>
                  <div className="project-card__links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link" aria-label={`${project.title} source code on GitHub`}>
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
                      </a>
                    )}
                    {project.githubBackend && (
                      <a href={project.githubBackend} target="_blank" rel="noopener noreferrer" className="project-card__link" aria-label={`${project.title} backend source code on GitHub`}>
                        <span className="project-card__backend-label">API</span>
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--live" aria-label={`Open ${project.title} live demo`}>
                        <span>Live site</span><Arrow direction="right" />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags" aria-label="Technologies used">
                  {project.tags.map((tag) => <span key={tag} className="project-card__tag">{tag}</span>)}
                </div>
              </div>
            </article>
          </div>

          <div className="project-carousel__controls">
            <div className="project-carousel__position" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="project-carousel__position-line" />
              <span>{String(projects.length).padStart(2, "0")}</span>
            </div>
            <div className="project-carousel__dots" aria-label="Choose a project">
              {projects.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`project-carousel__dot ${index === activeIndex ? "is-active" : ""}`}
                  aria-label={`Show project ${index + 1}: ${item.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => showProject(index)}
                />
              ))}
            </div>
            <div className="project-carousel__arrows">
              <button type="button" onClick={() => move(-1)} aria-label="Previous project"><Arrow direction="left" /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next project"><Arrow direction="right" /></button>
            </div>
          </div>
          <p className="project-carousel__hint">Use the arrows or swipe through the work</p>
        </div>
      </div>
    </section>
  );
}
