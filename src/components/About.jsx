import { useEffect, useRef } from "react";
import "./About.css";

const stats = [
  { value: "2+", label: "Full-Stack Projects" },
  { value: "MERN + DSA", label: "Core Skills" },
  { value: "AI + Backend", label: "Exploring" },
  { value: "5+", label: "Technologies Used" },
];

const info = {
  name: "Aman Chaurasiya",
  role: "Full Stack Developer (MERN Stack Enthusiast)",
  location: "India",
  email: "amanchaurasiya2207@gmail.com",
  bio: `Software Developer focused on building scalable web applications and solving real-world problems.

        I am a Computer Science undergraduate with a strong interest in full-stack development and Data Structures & Algorithms (C++).

        I enjoy building end-to-end applications using HTML, CSS, JavaScript, Node.js, Express, and REST APIs.

        I also work on authentication systems like JWT and bcrypt and am actively exploring AI integration in web applications.

        My goal is to grow as a full-stack developer by building practical, production-ready projects and gaining real industry experience through internships.`,
};

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add("about--visible");
        }
      },
      { threshold: 0.15 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about__inner">
        {/* LEFT CONTENT */}
        <div className="about__text">
          <p className="section-label">About Me</p>

          <h2 className="section-title">
            The person <br />
            behind the code
          </h2>

          <p className="about__bio">{info.bio}</p>

          <p className="about__detail">
            I enjoy building full-stack applications end-to-end, including APIs, backend logic, databases, and clean responsive UIs, with a focus on scalability and user experience.
          </p>

          {/* META INFO */}
          <div className="about__meta">
            <div className="about__meta-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 8.667A2.667 2.667 0 108 3.333a2.667 2.667 0 000 5.334zM8 10c-3.333 0-5.333 1.333-5.333 2.667V14h10.666v-1.333C13.333 11.333 11.333 10 8 10z"
                  fill="currentColor"
                />
              </svg>
              {info.name}
            </div>

            <div className="about__meta-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1.333a4.667 4.667 0 100 9.334A4.667 4.667 0 008 1.333zm0 8A3.333 3.333 0 118 2a3.333 3.333 0 010 6.666zm3.76 1.573l2.12 2.12-.943.947-2.12-2.12a6.613 6.613 0 00.943-.947z"
                  fill="currentColor"
                />
              </svg>
              {info.role}
            </div>

            <div className="about__meta-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1.333C5.42 1.333 3.333 3.42 3.333 6c0 3.5 4.667 8.667 4.667 8.667S12.667 9.5 12.667 6c0-2.58-2.087-4.667-4.667-4.667zM8 7.667A1.667 1.667 0 118 4.333a1.667 1.667 0 010 3.334z"
                  fill="currentColor"
                />
              </svg>
              {info.location}
            </div>

            <a
              href={`mailto:${info.email}`}
              className="about__meta-item about__meta-link"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.333 2.667H2.667C1.933 2.667 1.34 3.267 1.34 4L1.333 12c0 .733.6 1.333 1.334 1.333h10.666C14.067 13.333 14.667 12.733 14.667 12V4c0-.733-.6-1.333-1.334-1.333zm0 2.666L8 9 2.667 5.333V4L8 7.333 13.333 4v1.333z"
                  fill="currentColor"
                />
              </svg>
              {info.email}
            </a>
          </div>
        </div>

        {/* RIGHT STATS */}
        <div className="about__stats">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="about__stat-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="about__stat-value">{s.value}</div>
              <div className="about__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
