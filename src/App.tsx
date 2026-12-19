import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import {
  MotionPreferencesProvider,
  useMotionPreferences,
} from './controllers/MotionPreferencesContext';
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

const InfiniteCitadel3D = lazy(() => import('./components/stage/InfiniteCitadel3D'));

function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function GenesisAtlasExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { citadel3dEnabled } = useMotionPreferences();
  const { activeChapterId, transitionBanner, jumpToChapter } = useActiveChapter();
  const [overridePose, setOverridePose] = useState<SenaPose | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(() => !supportsWebGL());
  const [slash3dCount, setSlash3dCount] = useState(0);

  const citadel3dActive = citadel3dEnabled && !webglUnavailable;

  useScrollChoreography(rootRef);

  const handleWebGLFallback = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const handleTrigger3DSlash = useCallback(() => {
    setSlash3dCount((c) => c + 1);
  }, []);

  const handleDebugSlash = () => {
    jumpToChapter('prologue');
    setOverridePose('slash');
    handleTrigger3DSlash();
    window.setTimeout(() => setOverridePose(null), 1200);
  };

  return (
    <div ref={rootRef} style={{ position: 'relative' }}>
      {/* Lazy-Loaded Real-Time 3D Infinite Loom-Citadel World */}
      {citadel3dActive && (
        <Suspense fallback={null}>
          <InfiniteCitadel3D
            slashTrigger={slash3dCount}
            onWebGLUnavailable={handleWebGLFallback}
          />
        </Suspense>
      )}

      <a href="#main-content" className="skip-link">
        Skip to Genesis chapters &amp; event information
      </a>

      <AtlasHeader activeChapterId={activeChapterId} onSelectChapter={jumpToChapter} />

      <SceneTransitionCurtain transition={transitionBanner} />

      <main
        id="main-content"
        tabIndex={-1}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <PrologueSection
          onBeginJourney={() => jumpToChapter('calling')}
          citadel3dActive={citadel3dActive}
          onTrigger3DSlash={handleTrigger3DSlash}
        />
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
