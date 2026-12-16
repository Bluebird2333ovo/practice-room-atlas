import { useCallback, useEffect, useRef, useState } from 'react';
import type { FloorId, FloorPlanGeometry, RoomSuffix } from '../types';
import { roomIdOf } from '../types';

const NEUTRAL_FILL = 'rgba(10, 102, 194, 0.04)';
const ROOM_STROKE = '#8a93a3';
const ACCENT = '#0a66c2';

interface Props {
  floorId: FloorId; // label prefix only; geometry is shared
  geometry: FloorPlanGeometry;
  selectedSuffix: RoomSuffix | null;
  onSelectRoom: (suffix: RoomSuffix | null) => void;
}

interface Transform {
  scale: number;
  tx: number;
  ty: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

export default function FloorMap({ floorId, geometry, selectedSuffix, onSelectRoom }: Props) {
  const [transform, setTransform] = useState<Transform>({ scale: 1, tx: 0, ty: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pointerState = useRef<{ id: number; lastX: number; lastY: number } | null>(null);
  const pinchState = useRef<{ dist: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  useEffect(() => {
    setTransform({ scale: 1, tx: 0, ty: 0 });
  }, [floorId]);

  const clampTransform = useCallback((t: Transform): Transform => {
    const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, t.scale));
    return { scale, tx: t.tx, ty: t.ty };
  }, []);

  const zoomAt = useCallback((cx: number, cy: number, factor: number) => {
    setTransform((t) => {
      const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, t.scale * factor));
      const applied = scale / t.scale;
      return clampTransform({
        scale,
        tx: cx - (cx - t.tx) * applied,
        ty: cy - (cy - t.ty) * applied,
      });
    });
  }, [clampTransform]);

  const onWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    zoomAt(e.clientX - rect.left, e.clientY - rect.top, e.deltaY < 0 ? 1.15 : 1 / 1.15);
  }, [zoomAt]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinchState.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) };
    }
    pointerState.current = { id: e.pointerId, lastX: e.clientX, lastY: e.clientY };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (pointers.current.has(e.pointerId)) {
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (pointers.current.size === 2 && pinchState.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const factor = dist / pinchState.current.dist;
      if (Math.abs(factor - 1) > 0.01) {
        const rect = svgRef.current?.getBoundingClientRect();
        if (rect) {
          zoomAt((a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top, factor);
        }
        pinchState.current = { dist };
      }
      return;
    }
    const ps = pointerState.current;
    if (!ps || ps.id !== e.pointerId) return;
    const dx = e.clientX - ps.lastX;
    const dy = e.clientY - ps.lastY;
    ps.lastX = e.clientX;
    ps.lastY = e.clientY;
    setTransform((t) => clampTransform({ ...t, tx: t.tx + dx, ty: t.ty + dy }));
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchState.current = null;
    if (pointerState.current?.id === e.pointerId) pointerState.current = null;
  };

  const renderRects = (rects: { x: number; y: number; width: number; height: number }[], cls: string) =>
    rects.map((r, i) => (
      <rect key={i} x={r.x} y={r.y} width={r.width} height={r.height} rx={4} className={cls} />
    ));

  return (
    <div className="floor-map-wrap">
      <svg
        ref={svgRef}
        className="floor-map"
        viewBox={`0 0 ${geometry.canvas.width} ${geometry.canvas.height}`}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="application"
        aria-label={`${floorId} 平面示意图`}
      >
        <g transform={`translate(${transform.tx} ${transform.ty}) scale(${transform.scale})`}>
          <rect
            x={0} y={0}
            width={geometry.canvas.width} height={geometry.canvas.height}
            fill="#ffffff" stroke="#d9d9d9" rx={8}
          />
          {geometry.base && (
            <image
              href={geometry.base.src}
              x={0} y={0}
              width={geometry.base.width}
              height={geometry.base.height}
              preserveAspectRatio="none"
            />
          )}
          <text x={16} y={40} className="map-hint">
            真实平面底图 · 虚线命中区为待核对占位，不代表真实房间边界
          </text>
          {renderRects(geometry.corridors, 'corridor-rect')}
          {renderRects(geometry.stairs, 'service-rect')}
          {renderRects(geometry.elevators, 'service-rect')}
          {geometry.rooms.map(({ suffix, x, y, width, height }) => {
            const selected = suffix === selectedSuffix;
            return (
              <g
                key={suffix}
                transform={`translate(${x} ${y})`}
                onClick={() => onSelectRoom(selected ? null : suffix)}
                className={`room-block${selected ? ' selected' : ''}`}
                role="button"
                aria-label={`琴房 ${roomIdOf(floorId, suffix)}`}
              >
                <rect
                  width={width} height={height} rx={6}
                  fill={selected ? 'rgba(10, 102, 194, 0.14)' : NEUTRAL_FILL}
                  stroke={selected ? ACCENT : ROOM_STROKE}
                  strokeWidth={selected ? 3 : 1.2}
                  strokeDasharray={selected ? undefined : '7 5'}
                />
                <text
                  x={width / 2} y={height / 2}
                  textAnchor="middle" dominantBaseline="central"
                  className="room-label"
                >
                  {roomIdOf(floorId, suffix)}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <div className="map-legend">
        <span className="legend-item"><i style={{ background: 'transparent', border: '1.5px dashed #8a93a3', width: 12, height: 12 }} />琴房命中区（待核对占位）</span>
        <span className="legend-item"><i style={{ background: '#0a66c2' }} />选中</span>
      </div>
    </div>
  );
}
