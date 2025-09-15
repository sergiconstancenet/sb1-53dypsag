import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BioSection from './components/BioSection';
import ActorSection from './components/ActorSection';
import About from './components/About';
import Services from './components/Services';
import Results from './components/Results';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Header />
      <Hero />
      <BioSection />
      <ActorSection />
      <About />
      <Services />
      <Results />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;