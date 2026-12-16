import { useState } from 'react';
import FloorSelector from './components/FloorSelector';
import FloorMap from './components/FloorMap';
import RoomSearch from './components/RoomSearch';
import RoomDetailSheet from './components/RoomDetailSheet';
import ContactFooter from './components/ContactFooter';
import { floorPlanGeometry } from './data/geometry';
import { getRoomRecord, hasSuffix } from './data/rooms';
import type { FloorId, RoomSuffix } from './types';
import { FLOOR_IDS } from './types';

/**
 * Selection state is the SUFFIX (physical room position), not the full room
 * number: switching floors preserves the selection when the corresponding
 * room exists on the new floor.
 */
export default function App() {
  const [floorId, setFloorId] = useState<FloorId>(FLOOR_IDS[0]);
  const [selectedSuffix, setSelectedSuffix] = useState<RoomSuffix | null>(null);

  const switchFloor = (next: FloorId) => {
    setFloorId(next);
    // preserve selection only if the same physical room exists (shared geometry)
    if (selectedSuffix && !hasSuffix(selectedSuffix)) setSelectedSuffix(null);
  };

  const handleSearchSelect = (f: FloorId, suffix: RoomSuffix) => {
    setFloorId(f);
    setSelectedSuffix(suffix);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>琴房地图</h1>
        <p className="subtitle">上海音乐学院 · 零陵路校区（学生自建非官方项目）</p>
      </header>
      <FloorSelector
        floors={FLOOR_IDS.map((id) => ({ floorId: id, floorLabel: id.replace('F', ' 层') }))}
        activeFloorId={floorId}
        onChange={(id) => switchFloor(id as FloorId)}
      />
      <RoomSearch currentFloorId={floorId} onSelect={handleSearchSelect} />
      <main className="map-area">
        <FloorMap
          floorId={floorId}
          geometry={floorPlanGeometry}
          selectedSuffix={selectedSuffix}
          onSelectRoom={setSelectedSuffix}
        />
      </main>
      <ContactFooter />
      <RoomDetailSheet
        floorId={floorId}
        suffix={selectedSuffix}
        getRecord={getRoomRecord}
        onClose={() => setSelectedSuffix(null)}
      />
    </div>
  );
}
