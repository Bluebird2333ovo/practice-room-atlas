interface Props {
  floors: { floorId: string; floorLabel: string }[];
  activeFloorId: string;
  onChange: (floorId: string) => void;
}

export default function FloorSelector({ floors, activeFloorId, onChange }: Props) {
  return (
    <div className="floor-selector" role="tablist" aria-label="楼层选择">
      {floors.map((f) => (
        <button
          key={f.floorId}
          role="tab"
          aria-selected={f.floorId === activeFloorId}
          className={`floor-btn${f.floorId === activeFloorId ? ' active' : ''}`}
          onClick={() => onChange(f.floorId)}
        >
          {f.floorLabel}
        </button>
      ))}
    </div>
  );
}
