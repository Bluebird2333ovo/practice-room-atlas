/**
 * Core data model — single schema source.
 *
 * Floor-independent room identity: each physical room position is identified
 * by a 2-digit SUFFIX (e.g. "01"). A full room number = floorId + suffix
 * (e.g. "1201"). The three floors share one physical floor plan, so map
 * geometry is defined once and referenced by suffix.
 */

export type FloorId = '11F' | '12F' | '13F';

export type RoomSuffix = string; // 2-digit suffix, e.g. "01"

export type RoomSizeCategory = 'small' | 'medium' | 'large';

export type Orientation = 'N' | 'S' | 'E' | 'W';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** SVG geometry of one room position — shared by all floors, keyed by suffix. */
export interface RoomGeometry extends Rect {
  suffix: RoomSuffix;
}

/** Shared physical floor plan geometry + optional real raster base layer. */
export interface FloorPlanGeometry {
  canvas: { width: number; height: number };
  /** real floor-plan image used as the visual base layer (raster-backed) */
  base?: {
    src: string;
    width: number;
    height: number;
    note?: string;
  };
  rooms: RoomGeometry[];
  corridors: Rect[];
  stairs: Rect[];
  elevators: Rect[];
}

/** Survey attributes of a room. Every field optional; missing = hidden in UI. */
export interface RoomAttributes {
  areaSqm?: number;
  sizeCategory?: RoomSizeCategory;
  windows?: { count: number; orientations?: Orientation[] };
  notes?: string;
}

/** A room record: identity + optional attributes. */
export interface RoomRecord {
  suffix: RoomSuffix;
  /** attributes shared by the same suffix across all floors (physical position) */
  shared?: RoomAttributes;
  /** per-floor overrides, keyed by floorId */
  byFloor?: Partial<Record<FloorId, RoomAttributes>>;
}

export const FLOOR_IDS: FloorId[] = ['11F', '12F', '13F'];

export function roomIdOf(floorId: FloorId, suffix: RoomSuffix): string {
  return `${floorId.replace('F', '')}${suffix}`;
}

export const SIZE_LABELS: Record<RoomSizeCategory, string> = {
  small: '小琴房',
  medium: '中型琴房',
  large: '大琴房',
};

export const ORIENTATION_LABELS: Record<Orientation, string> = {
  N: '北', S: '南', E: '东', W: '西',
};

/** Resolve the attributes of a room on a floor: per-floor override → shared → none. */
export function resolveAttributes(record: RoomRecord, floorId: FloorId): RoomAttributes {
  return { ...record.shared, ...record.byFloor?.[floorId] };
}
