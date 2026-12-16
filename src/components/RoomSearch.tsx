import { useMemo, useState } from 'react';
import type { FloorId, RoomSuffix } from '../types';
import { FLOOR_IDS, roomIdOf } from '../types';
import { parseRoomQuery } from '../data/rooms';

interface Props {
  currentFloorId: FloorId;
  onSelect: (floorId: FloorId, suffix: RoomSuffix) => void;
}

export default function RoomSearch({ currentFloorId, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  const placeholder = useMemo(() => `如 ${roomIdOf(currentFloorId, '01')} 或 01`, [currentFloorId]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseRoomQuery(query);
    if (!parsed) {
      setError('未找到该房间：请输入 4 位房间号（如 1201）或 2 位编号（如 01）');
      return;
    }
    setError(null);
    onSelect(parsed.floorId ?? currentFloorId, parsed.suffix);
    setQuery('');
  };

  return (
    <form className="room-search" onSubmit={submit} role="search">
      <input
        type="text"
        inputMode="numeric"
        value={query}
        placeholder={placeholder}
        aria-label="搜索房间号"
        onChange={(e) => {
          setQuery(e.target.value);
          setError(null);
        }}
      />
      <button type="submit" aria-label="搜索">搜索</button>
      {error && <div className="search-error" role="alert">{error}</div>}
      {FLOOR_IDS.length === 0 && null /* keep FLOOR_IDS referenced for future floor-aware hints */}
    </form>
  );
}
