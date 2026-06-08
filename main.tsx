import { useEffect, useState, useCallback, useRef, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';
import Footer from './components/Footer';

const HeroSection = lazy(() => import('./sections/HeroSection'));
const WhatWeBuildSection = lazy(() => import('./sections/WhatWeBuildSection'));
const HorizonSection = lazy(() => import('./sections/HorizonSection'));
const QuoteSection = lazy(() => import('./sections/QuoteSection'));
const VisionSection = lazy(() => import('./sections/VisionSection'));
const TrustSection = lazy(() => import('./sections/TrustSection'));
const CTASection = lazy(() => import('./sections/CTASection'));

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div className={`transition-opacity duration-700 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <CustomCursor />
        <GrainOverlay />
        <Navigation />

        <main id="main-content">
          <Suspense fallback={null}>
            <HeroSection />
          </Suspense>
          <Suspense fallback={null}>
            <WhatWeBuildSection />
          </Suspense>
          <Suspense fallback={null}>
            <HorizonSection />
          </Suspense>
          <Suspense fallback={null}>
            <QuoteSection />
          </Suspense>
          <Suspense fallback={null}>
            <VisionSection />
          </Suspense>
          <Suspense fallback={null}>
            <TrustSection />
          </Suspense>
          <Suspense fallback={null}>
            <CTASection />
          </Suspense>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
