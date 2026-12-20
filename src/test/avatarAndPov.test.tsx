import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { CastleHud } from '../components/layout/CastleHud';
import type { WalkPadVector } from '../components/stage/BigJapaneseCastle3D';
import { MotionPreferencesProvider, useMotionPreferences } from '../controllers/MotionPreferencesContext';
import { createAnimeAvatarRig } from '../controllers/animeAvatar';

describe('POV Camera Toggle & Stylized Anime Avatar Rig', () => {
  it('omits POV camera toggle on the arrival gate and hides the arrival overlay once entered', () => {
    const touchWalkRef = createRef<WalkPadVector>() as React.MutableRefObject<WalkPadVector>;
    touchWalkRef.current = { forward: 0, strafe: 0 };

    const onEnterCastle = vi.fn();
    const onToggleCameraMode = vi.fn();

    const { rerender } = render(
      <MotionPreferencesProvider>
        <CastleHud
          entered={false}
          cameraMode="first"
          onToggleCameraMode={onToggleCameraMode}
          currentRoom="prologue"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={onEnterCastle}
          onNavigateRoom={vi.fn()}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    expect(screen.getByText(/Otemon Entrance Gate/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /GENESIS 1\.0/i })).toBeInTheDocument();
    expect(screen.getByText(/Beginning of Something New/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /camera/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enter the Castle/i }));
    expect(onEnterCastle).toHaveBeenCalledTimes(1);

    rerender(
      <MotionPreferencesProvider>
        <CastleHud
          entered={true}
          cameraMode="first"
          onToggleCameraMode={onToggleCameraMode}
          currentRoom="calling"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={onEnterCastle}
          onNavigateRoom={vi.fn()}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    expect(screen.queryByText(/Otemon Entrance Gate/i)).not.toBeInTheDocument();

    const povBtn = screen.getByRole('button', { name: /first-person pov camera active/i });
    expect(povBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(povBtn);
    expect(onToggleCameraMode).toHaveBeenCalledTimes(1);

    rerender(
      <MotionPreferencesProvider>
        <CastleHud
          entered={true}
          cameraMode="third"
          onToggleCameraMode={onToggleCameraMode}
          currentRoom="calling"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={onEnterCastle}
          onNavigateRoom={vi.fn()}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    const thirdBtn = screen.getByRole('button', { name: /third-person character camera active/i });
    expect(thirdBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('builds the stylized anime avatar rig and updates pose for idle, fast walk, jump, and seated states', () => {
    const rig = createAnimeAvatarRig();
    expect(rig.root.children.length).toBeGreaterThan(0);
    const bodyPivot = rig.root.children[0];

    // Idle
    rig.update({ elapsed: 0.2, dt: 0.016, speed: 0, grounded: true, seated: false });
    const idleY = bodyPivot.position.y;

    // Fast sprint leans torso forward smoothly
    rig.update({ elapsed: 0.8, dt: 0.016, speed: 17.5, grounded: true, seated: false });
    expect(bodyPivot.rotation.x).toBeGreaterThan(0);

    // Airborne jump pitches smoothly into leap pose across frames
    for (let i = 0; i < 6; i += 1) {
      rig.update({ elapsed: 1.1 + i * 0.02, dt: 0.02, speed: 14, grounded: false, seated: false });
    }
    expect(bodyPivot.rotation.x).toBeGreaterThan(0.1);

    // Seated seiza on tatami cushion lowers hip toward cushion
    for (let i = 0; i < 12; i += 1) {
      rig.update({ elapsed: 1.6 + i * 0.05, dt: 0.05, speed: 0, grounded: true, seated: true });
    }
    expect(bodyPivot.position.y).toBeLessThan(idleY);

    expect(() => rig.dispose()).not.toThrow();
  });

  it('drives WalkPadVector smoothly from the analog touch stick, instant jump, and sprint toggle', () => {
    const touchWalkRef = createRef<WalkPadVector>() as React.MutableRefObject<WalkPadVector>;
    touchWalkRef.current = { forward: 0, strafe: 0, sprint: false };

    render(
      <MotionPreferencesProvider>
        <CastleHud
          entered={true}
          cameraMode="third"
          onToggleCameraMode={vi.fn()}
          currentRoom="calling"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={vi.fn()}
          onNavigateRoom={vi.fn()}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    const stick = screen.getByRole('application', { name: /Touch walk controls/i });
    stick.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 108, height: 108, right: 108, bottom: 108, x: 0, y: 0, toJSON: () => {} }) as DOMRect;

    // Push thumb upward past sprint outer ring
    const downEv = new MouseEvent('pointerdown', { bubbles: true, clientX: 54, clientY: 10 });
    Object.defineProperty(downEv, 'pointerId', { value: 1 });
    fireEvent(stick, downEv);
    expect(touchWalkRef.current.forward).toBeGreaterThan(0.75);
    expect(touchWalkRef.current.sprint).toBe(true);

    // Release resets analog movement vector
    const upEv = new MouseEvent('pointerup', { bubbles: true, clientX: 54, clientY: 54 });
    Object.defineProperty(upEv, 'pointerId', { value: 1 });
    fireEvent(stick, upEv);
    expect(touchWalkRef.current.forward).toBe(0);
    expect(touchWalkRef.current.strafe).toBe(0);

    // Sprint toggle locks brisk dash
    const sprintBtn = screen.getByRole('button', { name: /Sprint mode/i });
    fireEvent.click(sprintBtn);
    expect(sprintBtn).toHaveAttribute('aria-pressed', 'true');
    expect(touchWalkRef.current.sprint).toBe(true);

    // Jump triggers immediately on pointerDown
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Jump' }), { pointerId: 2 });
    expect(touchWalkRef.current.jumpRequested).toBe(true);
  });

  it('defaults HUD POV state to 3rd person and triggers Exit Gate callback to restore front gate page', () => {
    const touchWalkRef = createRef<WalkPadVector>() as React.MutableRefObject<WalkPadVector>;
    touchWalkRef.current = { forward: 0, strafe: 0 };
    const onNavigateRoom = vi.fn();

    const { rerender } = render(
      <MotionPreferencesProvider>
        <CastleHud
          entered={true}
          onToggleCameraMode={vi.fn()}
          currentRoom="calling"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={vi.fn()}
          onNavigateRoom={onNavigateRoom}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    expect(screen.getByRole('button', { name: /third-person character camera active/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    fireEvent.click(screen.getByRole('button', { name: /Exit Gate/i }));
    expect(onNavigateRoom).toHaveBeenCalledWith('prologue');

    rerender(
      <MotionPreferencesProvider>
        <CastleHud
          entered={false}
          onToggleCameraMode={vi.fn()}
          currentRoom="prologue"
          hoverInfo={null}
          touchWalkRef={touchWalkRef}
          onEnterCastle={vi.fn()}
          onNavigateRoom={onNavigateRoom}
          onInspectRoom={vi.fn()}
          citadel3dActive={true}
        />
      </MotionPreferencesProvider>
    );

    expect(screen.getByRole('button', { name: /Enter the Castle/i })).toBeInTheDocument();
  });

  it('keeps 3D Walkable Castle enabled even when OS prefers-reduced-motion is active unless explicitly opted out', () => {
    window.localStorage.clear();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    function Probe3d() {
      const { citadel3dEnabled, toggleCitadel3d } = useMotionPreferences();
      return (
        <button type="button" onClick={toggleCitadel3d}>
          {citadel3dEnabled ? '3D_ACTIVE' : '2D_FALLBACK'}
        </button>
      );
    }

    try {
      render(
        <MotionPreferencesProvider>
          <Probe3d />
        </MotionPreferencesProvider>
      );

      expect(screen.getByRole('button', { name: '3D_ACTIVE' })).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: '3D_ACTIVE' }));
      expect(screen.getByRole('button', { name: '2D_FALLBACK' })).toBeInTheDocument();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
