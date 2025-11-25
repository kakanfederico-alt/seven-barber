import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoStrip from './components/InfoStrip';
import ServicesList from './components/ServicesList';
import Gallery from './components/Gallery';
import BookingWizard from './components/BookingWizard';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-amber-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <InfoStrip />
        <ServicesList />
        <Gallery />
        <BookingWizard />
      </main>
      <Footer />
    </div>
  );
};

export default App;