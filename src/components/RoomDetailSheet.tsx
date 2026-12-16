import type { FloorId, RoomRecord, RoomSuffix } from '../types';
import {
  ORIENTATION_LABELS,
  SIZE_LABELS,
  roomIdOf,
  resolveAttributes,
} from '../types';

interface Props {
  floorId: FloorId;
  suffix: RoomSuffix | null;
  getRecord: (suffix: RoomSuffix) => RoomRecord | undefined;
  onClose: () => void;
}

function Row({ label, value }: { label: string; value?: React.ReactNode }) {
  if (value == null) return null; // hide unavailable fields entirely
  return (
    <div className="detail-row">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  );
}

export default function RoomDetailSheet({ floorId, suffix, getRecord, onClose }: Props) {
  if (suffix == null) return null;
  const record = getRecord(suffix);
  const attrs = record ? resolveAttributes(record, floorId) : {};
  const unknown = <span className="muted">未知</span>;

  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="room-sheet" role="dialog" aria-label={`琴房 ${roomIdOf(floorId, suffix)} 详情`}>
        <div className="sheet-handle" />
        <header className="sheet-header">
          <div>
            <h2>琴房 {roomIdOf(floorId, suffix)}</h2>
            <span className="floor-badge">{floorId}</span>
          </div>
          <button className="sheet-close" onClick={onClose} aria-label="关闭">✕</button>
        </header>
        <div className="sheet-body">
          {record == null && (
            <p className="muted">该房间的调查数据尚未录入。</p>
          )}
          <Row label="面积" value={attrs.areaSqm != null ? `约 ${attrs.areaSqm} ㎡` : undefined} />
          <Row label="类型" value={attrs.sizeCategory ? SIZE_LABELS[attrs.sizeCategory] : undefined} />
          <Row
            label="窗户"
            value={
              attrs.windows
                ? `${attrs.windows.count} 扇${attrs.windows.orientations?.length
                    ? `（${attrs.windows.orientations.map((o) => ORIENTATION_LABELS[o]).join('、')}）`
                    : ''}`
                : undefined
            }
          />
          <Row label="备注" value={attrs.notes} />
          {(attrs.areaSqm == null && attrs.sizeCategory == null && attrs.windows == null && !attrs.notes) && (
            <div className="detail-row">
              <span className="detail-label">调查数据</span>
              <span className="detail-value">{unknown}</span>
            </div>
          )}
        </div>
        <footer className="sheet-footer">
          <span className="muted small">示意图位置仅为示意，待与真实平面核对</span>
        </footer>
      </div>
    </>
  );
}
