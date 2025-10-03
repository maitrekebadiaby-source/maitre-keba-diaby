import React from 'react';
import './App.css';
import HeroBanner from './components/HeroBanner';
import HighlightBox from './components/HighlightBox';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <HeroBanner />
      <HighlightBox />
      <Services />
      <About />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
