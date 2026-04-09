import { useState, useEffect, useRef } from 'react';
import { DataProvider } from './context/DataContext';
import { SECTORS } from './data/sectors';
import Nav from './components/Nav';
import Hero from './components/Hero';
import SectorPanel from './components/SectorPanel';
import CountryToggle from './components/CountryToggle';
import SectorDots from './components/SectorDots';

function AppInner() {
  const [activeSector, setActiveSector] = useState('');
  const [activeSectorColor, setActiveSectorColor] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const progressRef = useRef(null);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = progress + '%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection observer for active sector detection
  useEffect(() => {
    const panels = SECTORS.map(s => document.getElementById(`p-${s.id}`)).filter(Boolean);
    if (!panels.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            const el = entry.target;
            const idx = SECTORS.findIndex(s => `p-${s.id}` === el.id);
            if (idx >= 0) {
              setActiveSector(SECTORS[idx].name);
              setActiveSectorColor(SECTORS[idx].cssVar);
              setActiveIndex(idx);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    panels.forEach(p => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    let gsapModule;
    import('gsap').then(mod => {
      gsapModule = mod.gsap || mod.default;

      // Hero
      gsapModule.from('.hero-sub', { opacity: 0, y: 20, duration: 1, delay: 0.2 });
      gsapModule.from('.hero-h', { opacity: 0, y: 50, duration: 1.3, delay: 0.4, ease: 'power3.out' });
      gsapModule.from('.hero-dek', { opacity: 0, y: 25, duration: 1, delay: 0.7 });
      gsapModule.from('.hero-scroll', { opacity: 0, duration: 1, delay: 1.1 });

      // Sector panels
      document.querySelectorAll('.panel[data-sector]').forEach(panel => {
        const header = panel.querySelector('.ph');
        if (header) {
          gsapModule.from(header, {
            opacity: 0, x: -30, duration: 0.8,
            scrollTrigger: { trigger: panel, start: 'top 80%', once: true },
          });
        }
        panel.querySelectorAll('.sc').forEach((card, i) => {
          gsapModule.from(card, {
            opacity: 0, y: 30, duration: 0.7, delay: i * 0.06,
            scrollTrigger: { trigger: card, start: 'top 92%', once: true },
          });
        });
        panel.querySelectorAll('.chart-wrap').forEach((chart, i) => {
          gsapModule.from(chart, {
            opacity: 0, y: 25, duration: 0.8, delay: i * 0.1,
            scrollTrigger: { trigger: chart, start: 'top 88%', once: true },
          });
        });
        const storyCard = panel.querySelector('.scard');
        if (storyCard) {
          gsapModule.from(storyCard, {
            opacity: 0, x: -20, duration: 0.7,
            scrollTrigger: { trigger: storyCard, start: 'top 90%', once: true },
          });
        }
      });
    }).catch(() => {
      // GSAP failed to load — animations just won't play, app still works
    });
  }, []);

  return (
    <>
      <div id="progress-bar" ref={progressRef} />
      <Nav activeSector={activeSector} activeSectorColor={activeSectorColor} />
      <SectorDots activeIndex={activeIndex} />
      <CountryToggle />

      <Hero />

      {SECTORS.map(sector => (
        <SectorPanel key={sector.id} sector={sector} />
      ))}

      <footer>
        <div className="f-logo">MWR Intelligence</div>
        <div className="f-sub">A publication of MWR Collective — New Delhi</div>
        <a className="f-link" href="/stories/economy-velvet-rope-v2.html">
          Read: The Velvet Rope Economy →
        </a>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppInner />
    </DataProvider>
  );
}
