import { Chip } from "../ui";
import { QR_TYPES } from "../contentBuilders";
import type { QRTypeKey } from "../types";

interface Props {
  value: QRTypeKey;
  onChange: (type: QRTypeKey) => void;
}

export function TypeSelector({ value, onChange }: Props) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold tracking-[0.14em] text-subtle mb-3">QR TYPE</h3>
      <div role="tablist" aria-label="QR code type" className="flex flex-wrap gap-2">
        {Object.values(QR_TYPES).map((t) => (
          <Chip
            key={t.key}
            label={t.label}
            icon={t.icon}
            active={value === t.key}
            onClick={() => onChange(t.key)}
          />
        ))}
      </div>
    </div>
  );
}