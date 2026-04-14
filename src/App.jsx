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

export default function App() {
  return (
    <>
      <Navbar name={personalInfo.name} />

      <main>
        <Hero info={personalInfo} />
        <About info={personalInfo} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Certifications certifications={certifications} />
        <Contact info={personalInfo} />
      </main>

      <Footer info={personalInfo} />
    </>
  );
}
