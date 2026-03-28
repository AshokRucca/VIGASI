import React from 'react';
import Navbar from './components/Navbar/Navbar-animated';
import Hero from './components/Hero/Hero-animated';
import Testimonials from './components/Testimonials/Testimonials-animated';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer-animated';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
