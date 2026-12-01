import { useEffect, useRef, useState } from "react";
import { SiLeetcode } from "react-icons/si";
import "./ProblemSolving.css";

export default function ProblemSolving({ solvedCount, profileUrl, githubUrl }) {
  const ref = useRef(null);
  const animationFrame = useRef(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return undefined;

    const target = Number.parseInt(solvedCount, 10);
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add("problem-solving--visible");
      if (started) return;
      started = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(target);
        observer.disconnect();
        return;
      }

      const startTime = performance.now();
      const duration = 1100;
      const animateCount = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        setCount(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) animationFrame.current = requestAnimationFrame(animateCount);
        else observer.disconnect();
      };
      animationFrame.current = requestAnimationFrame(animateCount);
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame.current);
    };
  }, [solvedCount]);

  return (
    <section id="problem-solving" className="problem-solving" ref={ref}>
      <div className="container section-content problem-solving__inner">
        <div className="problem-solving__copy">
          <p className="section-label">Problem solving</p>
          <h2 className="section-title">Practice, one problem at a time.</h2>
          <p className="problem-solving__description">
            I enjoy working through data structures and algorithms challenges to sharpen my reasoning. Java is my primary language for DSA practice.
          </p>
          <div className="problem-solving__links">
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="problem-solving__link problem-solving__link--primary">
              <SiLeetcode aria-hidden="true" /> LeetCode profile <span aria-hidden="true">↗</span>
            </a>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="problem-solving__link">GitHub activity <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="problem-solving__stat" aria-label={`${solvedCount} LeetCode problems solved`}>
          <span className="problem-solving__stat-number">{count === Number.parseInt(solvedCount, 10) ? solvedCount : count}</span>
          <span className="problem-solving__stat-label">problems solved on LeetCode</span>
          <span className="problem-solving__stat-caption">A steady practice habit, built over time.</span>
        </div>
      </div>
    </section>
  );
}
