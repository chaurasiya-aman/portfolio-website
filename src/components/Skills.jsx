import { createElement, useEffect, useRef } from "react";
import { FaLaptopCode, FaCode, FaPalette, FaServer, FaDatabase, FaTools, FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript, SiCplusplus, SiPython, SiReact, SiRedux,
  SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress,
  SiJsonwebtokens, SiPassport, SiMongodb, SiMysql, SiPrisma, SiGit,
  SiGithub, SiPostman, SiCloudinary, SiRender, SiVercel,
} from "react-icons/si";
import { LuNetwork, LuBoxes, LuServer, LuPlug, LuShieldCheck, LuLayers, LuDatabase } from "react-icons/lu";
import "./Skills.css";

const categoryIcons = { FaLaptopCode, FaCode, FaPalette, FaServer, FaDatabase, FaTools };

const technologyIcons = {
  Java: [FaJava, "#e76f00"],
  "C++": [SiCplusplus, "#00599c"],
  JavaScript: [SiJavascript, "#f0db4f"],
  Python: [SiPython, "#3776ab"],
  React: [SiReact, "#61dafb"],
  "Redux Toolkit": [SiRedux, "#764abc"],
  HTML5: [SiHtml5, "#e34f26"],
  CSS3: [SiCss, "#1572b6"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  Bootstrap: [SiBootstrap, "#7952b3"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress, "#353535"],
  "Data Structures & Algorithms": [LuNetwork, "#5371c8"],
  OOP: [LuBoxes, "#5371c8"],
  DBMS: [LuDatabase, "#5371c8"],
  "Operating Systems": [LuServer, "#5371c8"],
  "Computer Networks": [LuNetwork, "#5371c8"],
  "REST APIs": [LuPlug, "#5371c8"],
  "JWT Authentication": [SiJsonwebtokens, "#d63aff"],
  OAuth2: [LuShieldCheck, "#5371c8"],
  "Passport.js": [SiPassport, "#34e27a"],
  "MVC Architecture": [LuLayers, "#5371c8"],
  MongoDB: [SiMongodb, "#47a248"],
  "MongoDB Atlas": [SiMongodb, "#47a248"],
  MySQL: [SiMysql, "#4479a1"],
  SQL: [LuDatabase, "#4479a1"],
  "Prisma ORM": [SiPrisma, "#2d3748"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#181717"],
  Postman: [SiPostman, "#ff6c37"],
  "VS Code": [VscVscode, "#007acc"],
  Cloudinary: [SiCloudinary, "#3448c5"],
  Render: [SiRender, "#46e3b7"],
  Vercel: [SiVercel, "#111111"],
};

function CategoryHeading({ category, icon, index }) {
  return (
    <div className="skills__card-header">
      <span className="skills__icon" aria-hidden="true">{createElement(icon, { className: "skills__icon-svg" })}</span>
      <h3 id={`skill-category-${index}`} className="skills__category">{category}</h3>
    </div>
  );
}

function SkillLogo({ name, fallback: FallbackIcon }) {
  const [Icon, color] = technologyIcons[name] || [FallbackIcon, "#5371c8"];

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
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <div className="skills__header">
          <p className="section-label">Tech stack</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">The languages, concepts, and tools I use to build software.</p>
        </div>

        <div className="skills__grid">
          {skills.map((group, index) => {
            const CategoryIcon = categoryIcons[group.icon] || FaCode;
            const direction = "right";
            const duration = `${19 + index * 1.6 + group.items.length * 0.55}s`;

            return (
              <section
                key={group.category}
                className={`skills__card skills__card--${direction}`}
                style={{ animationDelay: `${index * 0.08}s` }}
                aria-labelledby={`skill-category-${index}`}
              >
                <CategoryHeading category={group.category} icon={CategoryIcon} index={index} />
                <div className="skills__marquee" role="group" aria-label={`${group.category} technologies`} tabIndex={0}>
                  <div
                    className={`skills__track skills__track--${direction}`}
                    style={{
                      "--skills-marquee-duration": duration,
                      "--skills-row-delay": `${index}s`,
                    }}
                  >
                    <ul className="skills__items">
                      {group.items.map((item) => <SkillLogo key={item} name={item} fallback={CategoryIcon} />)}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
