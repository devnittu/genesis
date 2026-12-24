import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from './data/genesisData';
import { useSmoothScroll, scrollToTop } from './hooks/useSmoothScroll';
import { Navigation } from './components/Navigation';
import { KyotoWorld3D } from './components/world/KyotoWorld3D';
import { OpeningPortal } from './components/OpeningPortal';
import { RegisterModal } from './components/RegisterModal';
import { HeroIntroBridge } from './sections/HeroIntroBridge';
import { DomainsSection } from './sections/DomainsSection';
import { PrizesGuidelinesTimeline } from './sections/PrizesGuidelinesTimeline';
import { SponsorsJudgesFaq } from './sections/SponsorsJudgesFaq';
import { MultiverseRegisterFooter } from './sections/MultiverseRegisterFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [registerOpen, setRegisterOpen] = useState<boolean>(false);
  const [selectedDomain, setSelectedDomain] = useState<string | undefined>(undefined);
  const [squadSummary, setSquadSummary] = useState<string | undefined>(undefined);
  const [portalOpen, setPortalOpen] = useState<boolean>(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useSmoothScroll();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(item.id),
          onEnterBack: () => setActiveSection(item.id),
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const openRegister = (domainId?: string, roster?: string) => {
    setSelectedDomain(domainId);
    setSquadSummary(roster);
    setRegisterOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] relative transition-colors duration-300">
      <OpeningPortal isOpen={portalOpen} onComplete={() => setPortalOpen(false)} />

      {/* Persistent Kyoto Pagoda & Zen Garden 3D Sanctuary */}
      <KyotoWorld3D theme={theme} />

      <Navigation
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenRegister={() => openRegister()}
      />

      <main className="relative z-10">
        <HeroIntroBridge
          onOpenRegister={() => openRegister()}
          onReplayPortal={() => {
            scrollToTop(true);
            setPortalOpen(true);
          }}
        />
        <DomainsSection
          theme={theme}
          onSelectDomainRegister={(domainId) => openRegister(domainId)}
        />
        <PrizesGuidelinesTimeline onOpenRegister={() => openRegister()} />
        <SponsorsJudgesFaq />
        <MultiverseRegisterFooter
          onOpenRegisterWithSquad={(roster) => openRegister(undefined, roster)}
        />
      </main>

      <RegisterModal
        isOpen={registerOpen}
        initialDomain={selectedDomain}
        initialSquadSummary={squadSummary}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}

export default App;
