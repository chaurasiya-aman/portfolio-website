import { createElement, useEffect, useRef } from "react";
import { FaLaptopCode, FaCode, FaPalette, FaServer, FaDatabase, FaTools, FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript, SiCplusplus, SiPython, SiReact, SiRedux,
  SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiPassport, SiMongodb, SiMysql, SiPrisma, SiGit, SiGithub,
  SiPostman, SiRender, SiVercel,
} from "react-icons/si";
import { LuNetwork, LuBoxes, LuServer, LuPlug, LuShieldCheck, LuLayers, LuDatabase } from "react-icons/lu";
import "./Skills.css";

const categoryIcons = { FaLaptopCode, FaCode, FaPalette, FaServer, FaDatabase, FaTools };
const categoryAccents = ["#6366f1", "#22d3ee", "#a78bfa", "#38bdf8", "#818cf8", "#34d399"];

const technologyIcons = {
  Java: [FaJava, "#e76f00"],
  "C++": [SiCplusplus, "#00599c"],
  JavaScript: [SiJavascript, "#f0db4f"],
  Python: [SiPython, "#3776ab"],
  SQL: [LuDatabase, "#38bdf8"],
  React: [SiReact, "#61dafb"],
  "React.js": [SiReact, "#61dafb"],
  "Redux Toolkit": [SiRedux, "#764abc"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  Bootstrap: [SiBootstrap, "#7952b3"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress, "#f8fafc"],
  "REST APIs": [LuPlug, "#22d3ee"],
  JWT: [SiJsonwebtokens, "#d63aff"],
  "JWT Authentication": [SiJsonwebtokens, "#d63aff"],
  OAuth2: [LuShieldCheck, "#22d3ee"],
  "Passport.js": [SiPassport, "#34e27a"],
  MongoDB: [SiMongodb, "#47a248"],
  MySQL: [SiMysql, "#4479a1"],
  Prisma: [SiPrisma, "#a78bfa"],
  "Prisma ORM": [SiPrisma, "#a78bfa"],
  SQLite: [LuDatabase, "#38bdf8"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#f8fafc"],
  Postman: [SiPostman, "#ff6c37"],
  "VS Code": [VscVscode, "#38bdf8"],
  Render: [SiRender, "#46e3b7"],
  Vercel: [SiVercel, "#f8fafc"],
  OOP: [LuBoxes, "#a78bfa"],
  DBMS: [LuDatabase, "#22d3ee"],
  "Operating Systems": [LuServer, "#818cf8"],
  "Computer Networks": [LuNetwork, "#38bdf8"],
  "Data Structures & Algorithms": [LuNetwork, "#38bdf8"],
};

function CategoryHeading({ category, icon, index }) {
  return (
    <div className="skills__card-header">
      <span className="skills__icon" aria-hidden="true">{createElement(icon, { className: "skills__icon-svg" })}</span>
      <h3 id={`skill-category-${index}`} className="skills__category">{category}</h3>
      <span className="skills__count">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

function SkillLogo({ name, fallback: FallbackIcon }) {
  const [Icon, color] = technologyIcons[name] || [FallbackIcon, "#22d3ee"];
  return (
    <li className="skills__item" style={{ "--skill-brand": color }}>
      <Icon className="skills__item-icon" aria-hidden="true" focusable="false" />
      <span className="skills__item-label">{name}</span>
    </li>
  );
}

export default function Skills({ skills }) {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) section.classList.add("skills--visible");
    }, { threshold: 0.08 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container section-content">
        <header className="skills__header">
          <p className="section-label">Technical toolkit</p>
          <h2 className="section-title">Tools for thoughtful engineering.</h2>
          <p className="section-subtitle">Languages, frameworks, and fundamentals I use to build useful software.</p>
        </header>

        <div className="skills__grid">
          {skills.map((group, index) => {
            const CategoryIcon = categoryIcons[group.icon] || FaCode;
            return (
              <article
                key={group.category}
                className="skills__card"
                style={{ "--skill-delay": `${index * 80}ms`, "--category-accent": categoryAccents[index % categoryAccents.length] }}
                aria-labelledby={`skill-category-${index}`}
              >
                <CategoryHeading category={group.category} icon={CategoryIcon} index={index} />
                <ul className="skills__items" aria-label={`${group.category} technologies`}>
                  {group.items.map((item) => <SkillLogo key={item} name={item} fallback={CategoryIcon} />)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
