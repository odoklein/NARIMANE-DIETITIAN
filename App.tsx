import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Instructor from './components/Instructor';
import Features from './components/Features';
import Curriculum from './components/Curriculum';
import Audience from './components/Audience';
import Certificate from './components/Certificate';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Instructor />
        <Features />
        <Curriculum />
        <Audience />
        <Certificate />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default App;