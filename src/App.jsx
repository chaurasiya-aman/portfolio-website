import "./styles/global.css";

import {
  personalInfo,
  skills,
  projects,
  certifications,
} from "./data/portfolioData";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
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
        <Projects projects={projects} />
        <Certifications certifications={certifications} />
        <Contact info={personalInfo} />
      </main>

      <Footer info={personalInfo} />
    </>
  );
}
