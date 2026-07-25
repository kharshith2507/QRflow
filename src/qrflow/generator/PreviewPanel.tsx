import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Download } from "lucide-react";
import { Button } from "../ui";
import { qualityFor, QR_TYPES } from "../contentBuilders";
import type { QRCustomization, QRTypeKey } from "../types";
import { useQRCode } from "../hooks";
import { canvasToDataURL, canvasToSVG, copyCanvasImage, downloadDataURL } from "../qrService";
import { useToast } from "../ToastContext";
import { cn } from "@/lib/utils";
import { Tilt3D } from "../Tilt3D";

interface Props {
  type: QRTypeKey;
  content: string;
  customization: QRCustomization;
}

const toneCls: Record<"success" | "warning" | "danger", string> = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
};

export function PreviewPanel({ type, content, customization }: Props) {
  const { canvasRef, isRendering, error } = useQRCode(content, customization);
  const { showToast } = useToast();
  const quality = qualityFor(content, customization.errorLevel);
  const [copied, setCopied] = useState(false);

  function withCanvas(fn: (canvas: HTMLCanvasElement) => void) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    fn(canvas);
  }

  const download = (fmt: "png" | "jpg" | "svg") =>
    withCanvas((canvas) => {
      const filename = `qrflow-${type}.${fmt}`;
      if (fmt === "svg") {
        const svg = canvasToSVG(canvas, customization.size);
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
        downloadDataURL(url, filename);
        URL.revokeObjectURL(url);
      } else {
        downloadDataURL(canvasToDataURL(canvas, fmt), filename);
      }
      showToast(`Downloaded ${filename}`, "success");
    });

  const copy = () =>
    withCanvas(async (canvas) => {
      try {
        await copyCanvasImage(canvas);
        showToast("Copied to clipboard", "success");
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      } catch {
        showToast("Clipboard unavailable", "error");
      }
    });

  return (
    <div className="lg:sticky lg:top-28 self-start">
      <div className="bg-surface border border-line rounded-[20px] p-6 md:p-7 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle mb-5">
          <span className="flex items-center gap-1.5">
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-colors",
                isRendering ? "bg-warning animate-pulse" : error ? "bg-danger" : "bg-success",
              )}
            />
            {error ? "Error" : isRendering ? "Rendering" : "Ready"}
          </span>
          <span>{QR_TYPES[type].label}</span>
        </div>

        <div className="relative bg-surface-2 rounded-2xl aspect-square grid place-items-center overflow-hidden perspective-1000">
          <motion.div
            key={`${type}-${customization.size}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="p-4 w-full h-full grid place-items-center"
          >
            <Tilt3D max={8} lift={8} scale={1.03} glare className="rounded-md">
              <canvas
                ref={canvasRef}
                className="max-w-full h-auto rounded-md block"
                role="img"
                aria-label={`Generated ${type} QR code`}
              />
            </Tilt3D>
          </motion.div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
          <Stat label="Size" value={`${customization.size}px`} />
          <Stat label="Level" value={customization.errorLevel} />
          <Stat label="Quality" value={quality.label} toneClass={toneCls[quality.tone]} />
        </dl>

        <div className="mt-6 grid grid-cols-4 gap-2">
          <Button size="sm" onClick={() => download("png")}>
            <Download className="w-3.5 h-3.5" strokeWidth={2} />
            PNG
          </Button>
          <Button size="sm" variant="secondary" onClick={() => download("jpg")}>
            JPG
          </Button>
          <Button size="sm" variant="secondary" onClick={() => download("svg")}>
            SVG
          </Button>
          <Button size="sm" variant="secondary" onClick={copy} aria-label="Copy image">
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="grid place-items-center text-success"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="grid place-items-center"
                >
                  <Copy className="w-3.5 h-3.5" strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>

        {error && (
          <p className="mt-4 text-[13px] text-danger">{error}</p>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  toneClass,
}: {
  label: string;
  value: string;
  toneClass?: string;
}) {
  return (
    <div className="bg-surface-2 rounded-xl py-2.5 px-2">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-subtle">{label}</dt>
      <dd
        className={cn(
          "mt-1 text-[12px] font-display font-semibold text-ink truncate rounded-full px-1.5 py-0.5 inline-block",
          toneClass,
        )}
      >
        {value}
      </dd>
    </div>
  );
}