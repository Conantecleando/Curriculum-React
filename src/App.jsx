import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);

    // Re-apply reveal animations for the new page
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
      section.classList.add('reveal');
      observer.observe(section);
    });
  }, [pathname]);
  return null;
};

function App() {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    // Hidden visit counter logic
    const currentVisits = localStorage.getItem('portfolio_visits') || 0;
    const newVisits = parseInt(currentVisits) + 1;
    localStorage.setItem('portfolio_visits', newVisits);
    setVisits(newVisits);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />

        {/* Hidden Visit Counter */}
        <img
          src="https://hits.dwyl.com/Conantecleando/portfolio-react.svg"
          alt="hidden counter"
          style={{ display: 'none' }}
        />
        <div style={{ display: 'none' }}>Visitas locales: {visits}</div>
      </div>
    </Router>
  );
}

export default App;
