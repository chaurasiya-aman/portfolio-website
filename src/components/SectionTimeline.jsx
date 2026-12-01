import { useEffect, useRef, useState } from "react";
import "./SectionTimeline.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function SectionTimeline() {
  const [layout, setLayout] = useState(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const layoutRef = useRef(null);

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return undefined;

    const sections = [...main.querySelectorAll("section[id]")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const currentLayout = layoutRef.current;
        if (reducedMotion.matches || !currentLayout) {
          setProgress(1);
          return;
        }
        const start = currentLayout.points[0]?.y ?? 0;
        const end = currentLayout.points.at(-1)?.y ?? 1;
        const readingLine = window.scrollY + window.innerHeight * 0.68;
        setProgress(clamp((readingLine - start) / Math.max(1, end - start), 0, 1));
      });
    };

    const measure = () => {
      const mainTop = window.scrollY + main.getBoundingClientRect().top;
      const contentWrappers = sections
        .map((section) => section.querySelector(".section-content"))
        .filter(Boolean);
      const contentLeft = contentWrappers.length
        ? Math.min(...contentWrappers.map((wrapper) => wrapper.getBoundingClientRect().left))
        : 20;
      const x = clamp(contentLeft - 10, 7, window.innerWidth * 0.22);
      const points = sections.map((section) => {
        const bounds = section.getBoundingClientRect();
        const top = window.scrollY + bounds.top - mainTop;
        const offset = section.id === "hero"
          ? Math.min(bounds.height * 0.36, 310)
          : Math.min(104, Math.max(62, bounds.height * 0.15));
        return { id: section.id, y: top + offset };
      });
      const height = Math.max(main.scrollHeight, points.at(-1)?.y ?? 0);
      const nextLayout = { width: document.documentElement.clientWidth, height, x, points };
      layoutRef.current = nextLayout;
      setLayout(nextLayout);
      updateProgress();
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-28% 0px -52% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(main);
    sections.forEach((section) => resizeObserver.observe(section));
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", updateProgress, { passive: true });
    reducedMotion.addEventListener?.("change", updateProgress);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", updateProgress);
      reducedMotion.removeEventListener?.("change", updateProgress);
    };
  }, []);

  if (!layout || layout.points.length < 2) return null;

  const first = layout.points[0];
  const last = layout.points.at(-1);
  const path = `M ${layout.x} ${first.y} L ${layout.x} ${last.y}`;

  return (
    <svg
      className="section-timeline"
      aria-hidden="true"
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      preserveAspectRatio="none"
      style={{ height: `${layout.height}px` }}
    >
      <defs>
        <linearGradient id="section-timeline-gradient" x1="0" y1={first.y} x2="0" y2={last.y} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="48%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <filter id="section-timeline-blur" x="-20" y="-20" width="40" height="40" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <path className="section-timeline__track" d={path} />
      <path className="section-timeline__glow" d={path} />
      <path
        className="section-timeline__progress"
        d={path}
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
      />
      {layout.points.map(({ id, y }) => (
        <g key={id} className={`section-timeline__node ${activeSection === id ? "is-active" : ""}`}>
          <circle className="section-timeline__node-glow" cx={layout.x} cy={y} r="8" />
          <circle className="section-timeline__node-ring" cx={layout.x} cy={y} r="4.5" />
          <circle className="section-timeline__node-core" cx={layout.x} cy={y} r="2" />
        </g>
      ))}
    </svg>
  );
}
