import { useCallback, useState } from 'react';
import { GENESIS_CONFIG, TrackItem } from './config/genesisConfig';
import { useSingleClockScroll } from './hooks/useSmoothScroll';
import { GenesisBlenderWorld } from './components/world/GenesisBlenderWorld';
import { HudOverlay } from './components/HudOverlay';
import { ChaptersOverlay } from './components/ChaptersOverlay';
import { RegisterModal } from './components/RegisterModal';

export function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string | undefined>(undefined);

  const handleChapterChange = useCallback((idx: number) => {
    setActiveChapter(idx);
  }, []);

  useSingleClockScroll(handleChapterChange);

  const openRegister = (domainId?: string) => {
    setSelectedDomain(domainId);
    setRegisterOpen(true);
  };

  const handleSelectTrackById = (trackId: string) => {
    const found = GENESIS_CONFIG.tracks.find((t) => t.id === trackId) || null;
    setActiveTrack(found);
  };

  return (
    <div className="relative min-h-screen bg-[#040203] text-[#FFF2F3]">
      <GenesisBlenderWorld
        onSelectTrack={handleSelectTrackById}
        onOpenRegister={(domainId) => openRegister(domainId)}
      />

      <HudOverlay
        activeChapter={activeChapter}
        onOpenRegister={() => openRegister()}
      />

      <ChaptersOverlay
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        onOpenRegister={(domainId) => openRegister(domainId)}
      />

      <RegisterModal
        isOpen={registerOpen}
        initialDomain={selectedDomain}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}

export default App;
