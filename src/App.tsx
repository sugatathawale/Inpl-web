import { Navigate, Route, Routes } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import WhatWeDo from './pages/WhatWeDo';
import HowWeWork from './pages/HowWeWork';
import Insights from './pages/Insights';
import Gallery from './pages/Gallery';
import Political from './pages/Political';
import Contact from './pages/Contact';

export default function App() {
  return (
    <>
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
