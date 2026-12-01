import "./styles/global.css";

import {
  personalInfo,
  skills,
  projects,
} from "./data/portfolioData";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import ProblemSolving from "./components/ProblemSolving";
import TechSphere from "./components/TechSphere";
import Projects from "./components/Projects";
import SectionTimeline from "./components/SectionTimeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PointerGlow from "./components/PointerGlow";
import "./App.css";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PointerGlow />
      <Navbar name={personalInfo.name} />

      <main id="main-content">
        <Hero info={personalInfo} />
        <About info={personalInfo} skills={skills} projects={projects} />
        <Skills skills={skills} />
        <TechSphere />
        <Education education={personalInfo.education} />
        <Projects projects={projects} />
        <ProblemSolving solvedCount={personalInfo.leetcodeSolved} profileUrl={personalInfo.leetcode} githubUrl={personalInfo.github} />
        <Contact info={personalInfo} />
        <SectionTimeline />
      </main>

      <Footer info={personalInfo} />
    </>
  );
}
