import type { FloorId, RoomRecord, RoomSuffix } from '../types';
import { floorPlanGeometry } from './geometry';

/**
 * ⚠️ PLACEHOLDER ROOM DATA — survey data not yet imported ⚠️
 *
 * The real room numbers and survey attributes (area, windows, notes…) have
 * not been provided. Records below contain ONLY identities (suffixes from the
 * placeholder geometry) with every attribute left empty, so the UI renders
 * "未知"/hidden fields instead of fabricated values.
 *
 * To add real data later:
 *  - shared attributes (same physical position on every floor): `shared`
 *  - per-floor differences: `byFloor: { '12F': { areaSqm: 14 } }`
 */
export const roomRecords: RoomRecord[] = floorPlanGeometry.rooms.map((g) => ({
  suffix: g.suffix,
}));

const recordBySuffix = new Map(roomRecords.map((r) => [r.suffix, r]));

export function getRoomRecord(suffix: RoomSuffix): RoomRecord | undefined {
  return recordBySuffix.get(suffix);
}

export function hasSuffix(suffix: RoomSuffix): boolean {
  return recordBySuffix.has(suffix);
}

/** All suffixes present in the (placeholder) geometry. */
export function allSuffixes(): RoomSuffix[] {
  return floorPlanGeometry.rooms.map((g) => g.suffix);
}

export function isValidFloorId(v: string): v is FloorId {
  return v === '11F' || v === '12F' || v === '13F';
}

/**
 * Parse a search query. Accepts a full room number ("1205") or a bare
 * suffix ("05"). Returns null when the input cannot refer to an existing room.
 */
export function parseRoomQuery(
  query: string,
): { floorId?: FloorId; suffix: RoomSuffix } | null {
  const q = query.trim();
  if (!q) return null;
  if (/^\d{4}$/.test(q)) {
    const floorId = `${q.slice(0, 2)}F`;
    const suffix = q.slice(2);
    return isValidFloorId(floorId) && hasSuffix(suffix)
      ? { floorId, suffix }
      : null;
  }
  if (/^\d{1,2}$/.test(q)) {
    const suffix = q.padStart(2, '0');
    return hasSuffix(suffix) ? { suffix } : null;
  }
  return null;
}
