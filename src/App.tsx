import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LogoIntro from './components/fx/LogoIntro';
import { useScrollFx } from './components/fx/useScrollFx';
import { useCardTilt } from './components/fx/useCardTilt';
import Home from './pages/Home';
import About from './pages/About';
import WhatWeDo from './pages/WhatWeDo';
import HowWeWork from './pages/HowWeWork';
import Insights from './pages/Insights';
import Gallery from './pages/Gallery';
import Political from './pages/Political';
import Contact from './pages/Contact';

export default function App() {
  const { pathname } = useLocation();
  /* Site-wide motion: heading reveals, count-ups, parallax, and 3D card tilt. */
  useScrollFx(pathname);
  useCardTilt();

  return (
    <>
      <LogoIntro />
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/how-we-work" element={<HowWeWork />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/political" element={<Political />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Navigate to="/what-we-do" replace />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}
