import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { CastleHud } from '../components/layout/CastleHud';
import type { WalkPadVector } from '../components/stage/BigJapaneseCastle3D';
import { MotionPreferencesProvider } from '../controllers/MotionPreferencesContext';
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

    // Airborne jump pitches forward into leap pose
    rig.update({ elapsed: 1.1, dt: 0.016, speed: 14, grounded: false, seated: false });
    expect(bodyPivot.rotation.x).toBeGreaterThan(0.1);

    // Seated seiza on tatami cushion lowers hip toward cushion
    for (let i = 0; i < 12; i += 1) {
      rig.update({ elapsed: 1.6 + i * 0.05, dt: 0.05, speed: 0, grounded: true, seated: true });
    }
    expect(bodyPivot.position.y).toBeLessThan(idleY);

    expect(() => rig.dispose()).not.toThrow();
  });
});
