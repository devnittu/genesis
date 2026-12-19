import { MotionPreferencesProvider } from './controllers/MotionPreferencesContext';
import { AtlasHeader } from './components/layout/AtlasHeader';
import { PrologueSection } from './components/chapters/PrologueSection';

/**
 * Phase 4 Vertical Slice entry point: renders only the Prologue opening slice
 * for browser & mobile inspection before building Phase 5 motion & Phase 6 chapters.
 */
export function App() {
  return (
    <MotionPreferencesProvider>
      <a href="#main-content" className="skip-link">
        Skip to Genesis prologue &amp; event facts
      </a>
      <AtlasHeader activeChapterId="prologue" availableChapterCount={1} />
      <main id="main-content" tabIndex={-1}>
        <PrologueSection showSliceBadge={true} />
      </main>
    </MotionPreferencesProvider>
  );
}

export default App;
