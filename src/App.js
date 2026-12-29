import React, { useEffect, useState } from 'react';
import './App.css';
import SinglePagePortfolio from './components/SinglePagePortfolio';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const VALID_SECTIONS = ['home', 'skills', 'projects', 'publications', 'contact'];

const SECTION_SCROLL_IDS = {
  home: 'section-home',
  skills: 'section-skills',
  projects: 'section-projects',
  publications: 'section-publications',
  contact: 'section-contact'
};

/**
 * Main Application Component
 *
 * Renders the Monograph editorial portfolio with Aotearoa Teal
 * Light/Dark theming, hash-based deep linking, and smooth section navigation.
 */
function App() {
  const [currentSection, setCurrentSection] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (VALID_SECTIONS.includes(hash)) return hash;
    }
    return 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (VALID_SECTIONS.includes(hash)) {
        setCurrentSection(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSectionChange = (sectionId) => {
    setCurrentSection(sectionId);
    if (typeof window !== 'undefined') {
      const cleanHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (cleanHash !== sectionId) {
        window.history.pushState(null, '', `#${sectionId}`);
      }
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetId = SECTION_SCROLL_IDS[sectionId] || `section-${sectionId}`;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const top = targetEl.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        currentSection={currentSection}
        setCurrentSection={handleSectionChange}
      />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <SinglePagePortfolio />
      </main>

      <Footer
        currentSection={currentSection}
        setCurrentSection={handleSectionChange}
      />
    </div>
  );
}

export default App;
