import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FlavorProvider } from './context/FlavorContext';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WhySnikks from './components/WhySnikks';
import Products from './components/Products';
import Founder from './components/Founder';
import Journey from './components/Journey';
import Health from './components/Health';
import Vision from './components/Vision';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <FlavorProvider>
      <AnimatePresence>
        {!loaded && <Loader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <WhySnikks />
        <Products />
        <Founder />
        <Journey />
        <Health />
        <Vision />
        <CTA />
      </main>

      <Footer />
    </FlavorProvider>
  );
}
