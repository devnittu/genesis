import { useCallback, useState } from 'react';
import { useSingleClockScroll } from './hooks/useSmoothScroll';
import { WatercolourExperience } from './components/WatercolourExperience';
import { PartnerModal } from './components/PartnerModal';

export function App() {
  const [, setActiveChapter] = useState(0);
  const [partnerOpen, setPartnerOpen] = useState(false);

  const handleChapterChange = useCallback((idx: number) => {
    setActiveChapter(idx);
  }, []);

  useSingleClockScroll(handleChapterChange);

  return (
    <div className="relative min-h-screen bg-[#070812] text-[#FAF4E8]">
      <WatercolourExperience onOpenPartner={() => setPartnerOpen(true)} />

      <PartnerModal isOpen={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </div>
  );
}

export default App;
