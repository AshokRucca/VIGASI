import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar/Navbar-animated';
import Hero from './components/Hero/Hero-animated';
import Testimonials from './components/Testimonials/Testimonials-animated';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer-animated';
import './App.css';
// SEO 
import { getPageSEO, GEO_CONFIG } from './Components/config/seoConfig';

function App() {
  const seo = getPageSEO('testimonials');
  return (
    <>

      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <link rel="canonical" href={seo.url} />
        
        {/* Geographic Tags */}
        <meta name="geo.region" content={GEO_CONFIG.geoRegion} />
        <meta name="geo.placename" content={GEO_CONFIG.city} />
        
        {/* Open Graph */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.url} />
        <meta property="og:image" content={seo.image} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
      </Helmet>

      {/*
          MAIN APP CONTAINER
          */}
      <div className="app-container">
        <Navbar />
        <main id="main-content" role="main">
        <Hero />
        <Testimonials />
        <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;