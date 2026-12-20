import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  MotionPreferencesProvider,
  useMotionPreferences,
} from './controllers/MotionPreferencesContext';
import { useActiveChapter } from './controllers/useActiveChapter';
import { useScrollChoreography } from './controllers/useScrollChoreography';
import { useSoundFx } from './controllers/useSoundFx';
import type { CastleRoomId } from './controllers/castleRooms';
import type { SenaPose } from './data/chapters';
import type {
  CameraPovMode,
  CastleHoverInfo,
  CastleInteractiveKind,
  WalkPadVector,
} from './components/stage/BigJapaneseCastle3D';
import { CastleHud } from './components/layout/CastleHud';
import { RoomInspectorSheet } from './components/stage/RoomInspectorSheet';
import { AtlasHeader } from './components/layout/AtlasHeader';
import { ChapterRail } from './components/layout/ChapterRail';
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

const BigJapaneseCastle3D = lazy(() => import('./components/stage/BigJapaneseCastle3D'));

function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function GenesisWalkableExperience() {
  const { citadel3dEnabled } = useMotionPreferences();
  const { playDoorSlide, playTempleBell, playChime } = useSoundFx();
  const [webglUnavailable, setWebglUnavailable] = useState(() => !supportsWebGL());

  // 3D Walkable Castle State (3rd-Person POV is the default primary camera)
  const [entered, setEntered] = useState(false);
  const [seated, setSeated] = useState(false);
  const [cameraMode, setCameraMode] = useState<CameraPovMode>('third');
  const [currentRoom, setCurrentRoom] = useState<CastleRoomId>('prologue');
  const [targetRoom, setTargetRoom] = useState<CastleRoomId>('prologue');
  const [navNonce, setNavNonce] = useState(0);
  const [hoverInfo, setHoverInfo] = useState<CastleHoverInfo | null>(null);
  const [openInspector, setOpenInspector] = useState<CastleRoomId | 'lounge' | 'all' | null>(null);
  const [selectedDomainIdx, setSelectedDomainIdx] = useState(0);

  const touchWalkRef = useRef<WalkPadVector>({ forward: 0, strafe: 0 });

  // 2D Accessible Fallback State (used when Reduced Motion is active or WebGL is unavailable)
  const fallbackRef = useRef<HTMLDivElement | null>(null);
  const { activeChapterId, transitionBanner, jumpToChapter } = useActiveChapter();
  const [overridePose] = useState<SenaPose | null>(null);

  const citadel3dActive = citadel3dEnabled && !webglUnavailable;

  useScrollChoreography(fallbackRef);

  const handleWebGLFallback = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const handleEnterCastle = useCallback(() => {
    setEntered(true);
    setOpenInspector(null);
    setCurrentRoom('calling');
    setTargetRoom('calling');
    setNavNonce((n) => n + 1);
    playDoorSlide();
  }, [playDoorSlide]);

  const handleExitGate = useCallback(() => {
    setEntered(false);
    setSeated(false);
    setHoverInfo(null);
    setOpenInspector(null);
    setCurrentRoom('prologue');
    setTargetRoom('prologue');
    setNavNonce((n) => n + 1);
    playDoorSlide();
  }, [playDoorSlide]);

  const handleToggleCameraMode = useCallback(() => {
    setCameraMode((prev) => (prev === 'first' ? 'third' : 'first'));
  }, []);

  useEffect(() => {
    if (!citadel3dActive || !entered) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'v' || e.key === 'V') {
        handleToggleCameraMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [citadel3dActive, entered, handleToggleCameraMode]);

  const handleNavigateRoom = useCallback(
    (roomId: CastleRoomId) => {
      if (roomId === 'prologue') {
        handleExitGate();
        return;
      }
      setEntered(true);
      setCurrentRoom(roomId);
      setTargetRoom(roomId);
      setNavNonce((n) => n + 1);
      playChime(659.25);
    },
    [handleExitGate, playChime]
  );

  const handleSelectInteractive = useCallback(
    (kind: CastleInteractiveKind, domainIndex?: number) => {
      if (kind === 'door-gate') {
        if (!entered) {
          handleEnterCastle();
        } else {
          playDoorSlide();
        }
        return;
      }
      if (kind === 'door-left' || kind === 'door-right') {
        playDoorSlide();
        return;
      }
      if (kind === 'domains' && typeof domainIndex === 'number') {
        setSelectedDomainIdx(domainIndex);
      }
      setEntered(true);
      if (kind !== 'lounge') {
        setCurrentRoom(kind);
      }
      setOpenInspector(kind);
      playChime(740);
    },
    [entered, handleEnterCastle, playChime, playDoorSlide]
  );

  const handleBellRung = useCallback(() => {
    playTempleBell(true);
  }, [playTempleBell]);

  // PRIMARY EXPERIENCE: Full-Screen Interactive Walkable 3D Japanese Castle
  if (citadel3dActive) {
    return (
      <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
        <a
          href="#all-facts-trigger"
          onClick={(e) => {
            e.preventDefault();
            setOpenInspector('all');
          }}
          className="skip-link"
        >
          Open all Genesis event facts
        </a>

        <Suspense fallback={null}>
          <BigJapaneseCastle3D
            entered={entered}
            cameraMode={cameraMode}
            targetRoom={targetRoom}
            navNonce={navNonce}
            touchWalkRef={touchWalkRef}
            onHoverInteractive={setHoverInfo}
            onSelectInteractive={handleSelectInteractive}
            onExitGate={handleExitGate}
            onSeatedChange={setSeated}
            onRoomZoneChange={setCurrentRoom}
            onDoorOpened={playDoorSlide}
            onBellRung={handleBellRung}
            onWebGLUnavailable={handleWebGLFallback}
          />
        </Suspense>

        <CastleHud
          entered={entered}
          seated={seated}
          cameraMode={cameraMode}
          onToggleCameraMode={handleToggleCameraMode}
          currentRoom={currentRoom}
          hoverInfo={hoverInfo}
          touchWalkRef={touchWalkRef}
          onEnterCastle={handleEnterCastle}
          onNavigateRoom={handleNavigateRoom}
          onInspectRoom={(room) => {
            playChime(587.33);
            setOpenInspector(room);
          }}
          citadel3dActive={citadel3dActive}
        />

        <RoomInspectorSheet
          openRoom={openInspector}
          selectedDomainIdx={selectedDomainIdx}
          onClose={() => setOpenInspector(null)}
          onNavigateRoom={(roomId) => {
            setOpenInspector(roomId);
            handleNavigateRoom(roomId);
          }}
          onRingBell={handleBellRung}
        />
      </div>
    );
  }

  // ACCESSIBLE 2D / REDUCED-MOTION FALLBACK (Zero lost functionality)
  return (
    <div ref={fallbackRef} style={{ position: 'relative' }}>
      <a href="#main-content" className="skip-link">
        Skip to Genesis chapters &amp; event information
      </a>

      <AtlasHeader
        activeChapterId={activeChapterId}
        onSelectChapter={jumpToChapter}
        citadel3dActive={false}
      />

      <SceneTransitionCurtain transition={transitionBanner} />

      <main id="main-content" tabIndex={-1} style={{ position: 'relative', zIndex: 2 }}>
        <PrologueSection
          onBeginJourney={() => jumpToChapter('calling')}
          citadel3dActive={false}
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
    </div>
  );
}

export function App() {
  return (
    <MotionPreferencesProvider>
      <GenesisWalkableExperience />
    </MotionPreferencesProvider>
  );
}

export default App;
