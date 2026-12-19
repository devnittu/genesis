import { useRef, useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import {
  resolveCastleWalkStep,
  resolveSolidCollisions,
  type BoxCollider,
} from '../components/stage/BigJapaneseCastle3D';
import { CASTLE_WAYPOINTS } from '../controllers/castleRooms';
import { CHAPTERS } from '../data/chapters';
import { MotionPreferencesProvider } from '../controllers/MotionPreferencesContext';
import { RoomInspectorSheet } from '../components/stage/RoomInspectorSheet';
import { CastleHud } from '../components/layout/CastleHud';

function HudHarness() {
  const [entered, setEntered] = useState(false);
  const walkRef = useRef({ forward: 0, strafe: 0 });
  return (
    <MotionPreferencesProvider>
      <CastleHud
        entered={entered}
        currentRoom={entered ? 'calling' : 'prologue'}
        hoverInfo={null}
        touchWalkRef={walkRef}
        onEnterCastle={() => setEntered(true)}
        onNavigateRoom={() => {}}
        onInspectRoom={() => {}}
        citadel3dActive={true}
      />
    </MotionPreferencesProvider>
  );
}

describe('Walkable 3D Japanese Castle Architecture & Room Inspection', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defines walkable waypoints across ground floor, wings, staircase/upper loft, and dawn sky-bridge', () => {
    expect(CASTLE_WAYPOINTS).toHaveLength(CHAPTERS.length);
    const ids = CASTLE_WAYPOINTS.map((w) => w.roomId);
    expect(ids).toEqual(CHAPTERS.map((c) => c.id));

    // Ground floor (y=2.3) -> Upper floor above staircase (y=9.7)
    const gate = CASTLE_WAYPOINTS.find((w) => w.roomId === 'prologue')!;
    const bellLoft = CASTLE_WAYPOINTS.find((w) => w.roomId === 'countdown')!;
    expect(gate.position[1]).toBeLessThan(bellLoft.position[1]);
  });

  it('clears the gate arrival overlay after clicking Enter the Castle and shows the room wayfinder', () => {
    render(<HudHarness />);

    const enterBtn = screen.getByRole('button', { name: /Enter the Castle/i });
    fireEvent.click(enterBtn);

    expect(screen.queryByRole('button', { name: /Enter the Castle/i })).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Castle rooms wayfinder/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspect/i })).toBeInTheDocument();
  });

  it('opens focused Japanese Washi inspection sheet with confirmed ₹60,000 prizes and closes cleanly', () => {
    let openRoom: 'prizes' | null = 'prizes';
    render(
      <MotionPreferencesProvider>
        <RoomInspectorSheet
          openRoom={openRoom}
          onClose={() => {
            openRoom = null;
          }}
          onNavigateRoom={() => {}}
        />
      </MotionPreferencesProvider>
    );

    expect(screen.getByRole('dialog', { name: /The Treasury Altar/i })).toBeInTheDocument();
    expect(screen.getByText('₹60,000')).toBeInTheDocument();
    expect(screen.getByText('₹25,000')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close inspection panel/i }));
    expect(openRoom).toBeNull();
  });

  it('enforces real AABB solid collision sliding, gate blocking, stair elevation, and tea dais height', () => {
    const colliders: BoxCollider[] = [
      { minX: 4, maxX: 6, minZ: 4, maxZ: 6, minY: 0, maxY: 10 },
    ];
    // Attempting to walk inside a pillar pushes the player smoothly back outside radius
    const pushed = resolveSolidCollisions(4.5, 4.5, 0, 0.72, colliders);
    expect(pushed.x < 4 || pushed.z < 4).toBe(true);

    // Closed Otemon gate blocks walking from z=24 past z=22.6
    const blocked = resolveCastleWalkStep(0, 24, 0, 20, false, []);
    expect(blocked.z).toBe(22.6);

    // Open gate + climbing Grand Staircase raises floorY smoothly toward 7.5m
    const midStairs = resolveCastleWalkStep(0, -22, 0, -23, true, []);
    expect(midStairs.floorY).toBeCloseTo(3.75, 2);

    // Stepping onto Ground Tea Lounge dais raises floorY to 0.3m
    const loungeStep = resolveCastleWalkStep(-8.5, 11, -8.5, 15, true, []);
    expect(loungeStep.floorY).toBe(0.3);
  });
});
