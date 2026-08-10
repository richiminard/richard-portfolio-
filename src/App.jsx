import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import WebSection from './components/WebSection';
import Covers from './components/Covers';
import Trailers from './components/Trailers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WebSection />
        <Covers />
        <Trailers />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
