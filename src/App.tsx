import { useRef, useState } from 'react';
import { MotionPreferencesProvider } from './controllers/MotionPreferencesContext';
import { useActiveChapter } from './controllers/useActiveChapter';
import { useScrollChoreography } from './controllers/useScrollChoreography';
import type { SenaPose } from './data/chapters';
import { AtlasHeader } from './components/layout/AtlasHeader';
import { ChapterRail } from './components/layout/ChapterRail';
import { DevMotionDebug } from './components/layout/DevMotionDebug';
import { SceneTransitionCurtain } from './components/stage/SceneTransitionCurtain';
import { PrologueSection } from './components/chapters/PrologueSection';
import { CallingSection } from './components/chapters/CallingSection';
import { DomainsSection } from './components/chapters/DomainsSection';
import { PrizesSection } from './components/chapters/PrizesSection';
import { CodexSection } from './components/chapters/CodexSection';
import { CountdownSection } from './components/chapters/CountdownSection';
import { AllianceSection } from './components/chapters/AllianceSection';
import { ArchiveSection } from './components/chapters/ArchiveSection';
import { FinaleSection } from './components/chapters/FinaleSection';
import { SponsorEnquiryForm } from './components/forms/SponsorEnquiryForm';

function GenesisAtlasExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { activeChapterId, transitionBanner, jumpToChapter } = useActiveChapter();
  const [overridePose, setOverridePose] = useState<SenaPose | null>(null);

  useScrollChoreography(rootRef);

  const handleDebugSlash = () => {
    jumpToChapter('prologue');
    setOverridePose('slash');
    window.setTimeout(() => setOverridePose(null), 1200);
  };

  return (
    <div ref={rootRef}>
      <a href="#main-content" className="skip-link">
        Skip to Genesis chapters &amp; event information
      </a>

      <AtlasHeader activeChapterId={activeChapterId} onSelectChapter={jumpToChapter} />

      <SceneTransitionCurtain transition={transitionBanner} />

      <main id="main-content" tabIndex={-1}>
        <PrologueSection onBeginJourney={() => jumpToChapter('calling')} />
        <CallingSection overridePose={overridePose} onJump={jumpToChapter} />
        <DomainsSection overridePose={overridePose} />
        <PrizesSection overridePose={overridePose} />
        <CodexSection overridePose={overridePose} />
        <CountdownSection overridePose={overridePose} />
        <AllianceSection
          overridePose={overridePose}
          enquirySlot={<SponsorEnquiryForm />}
        />
        <ArchiveSection overridePose={overridePose} />
        <FinaleSection overridePose={overridePose} onJump={jumpToChapter} />
      </main>

      <ChapterRail activeChapterId={activeChapterId} onJump={jumpToChapter} />

      <DevMotionDebug
        activeChapterId={activeChapterId}
        overridePose={overridePose}
        onOverridePose={setOverridePose}
        onTriggerTestSlash={handleDebugSlash}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionPreferencesProvider>
      <GenesisAtlasExperience />
    </MotionPreferencesProvider>
  );
}

export default App;
