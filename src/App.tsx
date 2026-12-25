import { useCallback, useState } from 'react';
import { useSingleClockScroll } from './hooks/useSmoothScroll';
import { BlenderCityExperience } from './components/akihabara/BlenderCityExperience';
import { PartnerModal } from './components/PartnerModal';

export function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [partnerOpen, setPartnerOpen] = useState(false);

  const handleChapterChange = useCallback((idx: number) => {
    setActiveChapter(idx);
  }, []);

  useSingleClockScroll(handleChapterChange);

  return (
    <div className="relative min-h-screen bg-[#050712] text-[#F8FAFC]">
      <BlenderCityExperience
        activeChapter={activeChapter}
        onOpenPartner={() => setPartnerOpen(true)}
      />

      <PartnerModal isOpen={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </div>
  );
}

export default App;
