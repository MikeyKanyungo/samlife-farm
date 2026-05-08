import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Impact from './components/Impact';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HorticulturePage from './pages/HorticulturePage';
import OrganicCropsPage from './pages/OrganicCropsPage';
import FarmerServicesPage from './pages/FarmerServicesPage';

function HomePage() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
          const navbarHeight = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - navbarHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="font-sans">
      <Hero />
      <About />
      <Products />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="font-sans">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/horticulture" element={<HorticulturePage />} />
        <Route path="/organic-crops" element={<OrganicCropsPage />} />
        <Route path="/farmer-services" element={<FarmerServicesPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;