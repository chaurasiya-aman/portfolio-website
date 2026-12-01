export default function TechSphere() {
  return (
    <section id="tech-sphere" className="tech-sphere">
      <div className="container section-content">
        <header className="tech-sphere__header">
          <p className="section-label">A closer look at my stack</p>
          <h2 className="section-title">Tech Sphere</h2>
          <p className="section-subtitle">
            A few of the tools and technologies I work with, orbiting the products I build.
          </p>
        </header>
        <div className="tech-sphere__art">
          <picture>
            <source media="(max-width: 600px)" srcSet="/tech-sphere-mobile.svg" />
            <img
              src="/tech-sphere.svg"
              alt="Java, Node.js, Express, DSA, React, MongoDB, SQL, Git, VS Code, C++, JavaScript, and Postman orbit around a web apps sphere."
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
