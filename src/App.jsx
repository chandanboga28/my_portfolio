import DotGridCanvas from './components/DotGridCanvas.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import OpenSource from './components/OpenSource.jsx';
import Projects from './components/Projects.jsx';
import EducationAchievements from './components/EducationAchievements.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <main className="portfolio-canvas">
      <DotGridCanvas />
      <Hero />
      <About />
      <Skills />
      <OpenSource />
      <Projects />
      <EducationAchievements />
      <Contact />
    </main>
  );
}
