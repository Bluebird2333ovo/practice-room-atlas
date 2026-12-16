import type { FloorPlanGeometry } from '../types';

/**
 * ⚠️ PLACEHOLDER GEOMETRY — NOT THE REAL FLOOR PLAN ⚠️
 *
 * The exact room positions, room count, corridors, staircases and elevators
 * have NOT been provided yet. Everything below exists only so the map
 * component is usable during development. It must be replaced with geometry
 * traced from the original floor plan before release.
 *
 * Room positions are keyed by SUFFIX (floor-independent). Do not treat these
 * shapes or numbers as accurate.
 */
export const floorPlanGeometry: FloorPlanGeometry = {
  canvas: { width: 700, height: 420 },
  rooms: [
    { suffix: '01', x: 20,  y: 20,  width: 90,  height: 70 },
    { suffix: '02', x: 130, y: 20,  width: 90,  height: 70 },
    { suffix: '03', x: 240, y: 20,  width: 90,  height: 70 },
    { suffix: '04', x: 380, y: 20,  width: 120, height: 90 },
    { suffix: '05', x: 540, y: 20,  width: 110, height: 90 },
    { suffix: '06', x: 20,  y: 140, width: 90,  height: 70 },
    { suffix: '07', x: 130, y: 140, width: 90,  height: 70 },
    { suffix: '08', x: 240, y: 140, width: 90,  height: 70 },
    { suffix: '09', x: 380, y: 160, width: 120, height: 120 },
    { suffix: '10', x: 540, y: 160, width: 110, height: 60 },
    { suffix: '11', x: 540, y: 240, width: 110, height: 60 },
    { suffix: '12', x: 20,  y: 280, width: 150, height: 110 },
    { suffix: '13', x: 200, y: 300, width: 90,  height: 90 },
    { suffix: '14', x: 320, y: 310, width: 100, height: 80 },
  ],
  corridors: [
    { x: 20, y: 95, width: 630, height: 40 },
    { x: 115, y: 215, width: 435, height: 60 },
  ],
  stairs: [
    { x: 20, y: 215, width: 80, height: 60 },
  ],
  elevators: [
    { x: 620, y: 310, width: 50, height: 80 },
  ],
};
