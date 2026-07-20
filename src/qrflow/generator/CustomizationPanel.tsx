import { LogoUpload } from "./LogoUpload";
import type { QRCustomization, ErrorCorrectionLevel } from "../types";

interface Props {
  value: QRCustomization;
  onChange: (patch: Partial<QRCustomization>) => void;
}

const swatchCls =
  "flex items-center gap-2.5 bg-surface-2 border border-transparent rounded-xl px-3 py-2.5 focus-within:bg-surface focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10 transition-all";

export function CustomizationPanel({ value, onChange }: Props) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold tracking-[0.14em] text-subtle mb-3">CUSTOMIZE</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fgColor" className="text-[13px] font-medium text-ink block mb-2">
            Foreground
          </label>
          <div className={swatchCls}>
            <input
              id="fgColor"
              type="color"
              value={value.fgColor}
              onChange={(e) => onChange({ fgColor: e.target.value })}
              className="w-7 h-7 rounded-md cursor-pointer border-0 bg-transparent"
            />
            <span className="text-[13px] text-muted-ink font-mono">
              {value.fgColor.toUpperCase()}
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="bgColor" className="text-[13px] font-medium text-ink block mb-2">
            Background
          </label>
          <div className={swatchCls}>
            <input
              id="bgColor"
              type="color"
              value={value.bgColor}
              onChange={(e) => onChange({ bgColor: e.target.value })}
              className="w-7 h-7 rounded-md cursor-pointer border-0 bg-transparent"
            />
            <span className="text-[13px] text-muted-ink font-mono">
              {value.bgColor.toUpperCase()}
            </span>
            <label className="ml-auto flex items-center gap-1.5 text-[12px] text-muted-ink cursor-pointer">
              <input
                type="checkbox"
                checked={value.transparent}
                onChange={(e) => onChange({ transparent: e.target.checked })}
                className="rounded accent-brand"
              />
              Transparent
            </label>
          </div>
        </div>

        <div>
          <label htmlFor="sizeSlider" className="text-[13px] font-medium text-ink block mb-2 flex items-center justify-between">
            <span>Size</span>
            <span className="text-muted-ink font-normal font-mono text-xs">{value.size}px</span>
          </label>
          <input
            id="sizeSlider"
            type="range"
            min={160}
            max={600}
            step={8}
            value={value.size}
            onChange={(e) => onChange({ size: Number(e.target.value) })}
            className="w-full accent-brand h-1"
          />
        </div>

        <div>
          <label htmlFor="marginSlider" className="text-[13px] font-medium text-ink block mb-2 flex items-center justify-between">
            <span>Margin</span>
            <span className="text-muted-ink font-normal font-mono text-xs">{value.margin}</span>
          </label>
          <input
            id="marginSlider"
            type="range"
            min={0}
            max={12}
            step={1}
            value={value.margin}
            onChange={(e) => onChange({ margin: Number(e.target.value) })}
            className="w-full accent-brand h-1"
          />
        </div>

        <div>
          <label htmlFor="errorLevel" className="text-[13px] font-medium text-ink block mb-2">
            Error correction
          </label>
          <select
            id="errorLevel"
            value={value.errorLevel}
            onChange={(e) => onChange({ errorLevel: e.target.value as ErrorCorrectionLevel })}
            className="w-full bg-surface-2 border border-transparent rounded-xl px-3 py-2.5 text-[14px] text-ink focus:bg-surface focus:border-brand focus:ring-4 focus:ring-brand/10 focus:outline-none transition-all"
          >
            <option value="L">Low (L)</option>
            <option value="M">Medium (M)</option>
            <option value="Q">Quartile (Q)</option>
            <option value="H">High (H) — best with logo</option>
          </select>
        </div>

        <LogoUpload logo={value.logo} onChange={(logo) => onChange({ logo })} />
      </div>
    </div>
  );
}