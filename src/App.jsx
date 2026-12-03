import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useScrollProgress } from './hooks/useScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import InfinityStonesTracker from './components/artifacts/InfinityStonesTracker';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EventIntroduction from './components/EventIntroduction';
import Events from './components/Events';
import Countdown from './components/Countdown';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Team from './components/Team';
import StudentCouncil from './components/StudentCouncil';
import Sponsors from './components/Sponsors';
import Winners from './components/Winners';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { progress, scrolled } = useScrollProgress();
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#030605] text-[#E6F4EE] selection:bg-[#00A86B] selection:text-[#030605]">
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

        <ScrollProgress progress={progress} />
        <CustomCursor />
        <ParticleBackground />
        <InfinityStonesTracker />

        {/* Subtle Film Grain Overlay */}
        <div aria-hidden="true" className="fixed inset-0 z-[55] film-grain" />

        <Navbar scrolled={scrolled} />

        <main className="relative z-10">
          <Hero />
          <About />
          <EventIntroduction />
          <Events />
          <Countdown />
          <Timeline />
          <Prizes />
          <Team />
          <StudentCouncil />
          <Sponsors />
          <Winners />
          <FAQ />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
