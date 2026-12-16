import type { FloorPlanGeometry } from '../types';

/**
 * Base layer = REAL floor plan raster (cleaned 2D base, perspective-corrected).
 * Source: public/maps/practice_room_floorplan_clean_2d.{svg,png}, viewBox 0 0 2464 744.
 *
 * ⚠️ The base SVG is raster-backed: it contains NO traced vector paths for
 * rooms, corridors, stairs or elevators. What is confirmed so far (visual
 * reading only, not verified against the original plan):
 *   - long slab building; rooms along north (top) and south (bottom) edges
 *   - two elevator/stair cores (left-centre and right-centre)
 *   - one large central space
 *   - NO room numbers visible in the image
 *
 * ⚠️ The room rects below are UNVERIFIED PLACEHOLDER HIT AREAS kept so that
 * selection, search and cross-floor behaviour remain testable. Their sizes
 * and positions do NOT correspond to the real plan and must be replaced with
 * traced polygons (keyed by suffix) after room-by-room verification.
 */
export const floorPlanGeometry: FloorPlanGeometry = {
  canvas: { width: 2464, height: 744 },
  base: {
    src: '/maps/practice_room_floorplan_clean_2d.png',
    width: 2464,
    height: 744,
    note: 'Cleaned 2D raster base — perspective-corrected photo, no invented room data',
  },
  rooms: [
    { suffix: '01', x: 60,   y: 60,  width: 160, height: 120 },
    { suffix: '02', x: 240,  y: 60,  width: 160, height: 120 },
    { suffix: '03', x: 420,  y: 60,  width: 160, height: 120 },
    { suffix: '04', x: 600,  y: 60,  width: 160, height: 120 },
    { suffix: '05', x: 780,  y: 60,  width: 160, height: 120 },
    { suffix: '06', x: 960,  y: 60,  width: 160, height: 120 },
    { suffix: '07', x: 1140, y: 60,  width: 160, height: 120 },
    { suffix: '08', x: 1500, y: 60,  width: 160, height: 120 },
    { suffix: '09', x: 1680, y: 60,  width: 160, height: 120 },
    { suffix: '10', x: 1860, y: 60,  width: 160, height: 120 },
    { suffix: '11', x: 2040, y: 60,  width: 160, height: 120 },
    { suffix: '12', x: 60,   y: 480, width: 160, height: 120 },
    { suffix: '13', x: 240,  y: 480, width: 160, height: 120 },
    { suffix: '14', x: 960,  y: 480, width: 160, height: 120 },
    { suffix: '15', x: 1140, y: 480, width: 160, height: 120 },
    { suffix: '16', x: 1500, y: 480, width: 160, height: 120 },
    { suffix: '17', x: 1680, y: 480, width: 160, height: 120 },
    { suffix: '18', x: 1860, y: 480, width: 160, height: 120 },
  ],
  // Real plan already shows corridors / stairs / elevators in the raster.
  // Keep arrays empty until individual boundaries are traced into polygons.
  corridors: [],
  stairs: [],
  elevators: [],
};
