import { useState, useEffect } from 'react';
import { SECTION_IDS } from './data';
import { useScrollSpy } from './hooks/useScrollSpy';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

export default function App() {
  const [theme, setTheme] = useState('light');
  const activeId = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <div className="app">
      <TopBar theme={theme} onToggle={toggleTheme} />
      <div className="layout-body">
        <Sidebar activeId={activeId} />
        <main className="main-content" id="main-content">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}
