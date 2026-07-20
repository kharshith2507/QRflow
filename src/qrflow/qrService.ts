import QRCode from "qrcode";
import type { QRCustomization } from "./types";

export async function renderQRToCanvas(
  canvas: HTMLCanvasElement,
  content: string,
  opts: QRCustomization,
): Promise<void> {
  await QRCode.toCanvas(canvas, content || " ", {
    width: opts.size,
    margin: opts.margin,
    errorCorrectionLevel: opts.errorLevel,
    color: {
      dark: opts.fgColor,
      light: opts.transparent ? "#00000000" : opts.bgColor,
    },
  });

  if (opts.logo) {
    await drawLogo(canvas, opts.logo);
  }
}

function drawLogo(canvas: HTMLCanvasElement, logoSrc: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return resolve();
    const img = new Image();
    img.onload = () => {
      const logoSize = canvas.width * 0.22;
      const x = (canvas.width - logoSize) / 2;
      const y = (canvas.height - logoSize) / 2;
      const pad = 6;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(x - pad, y - pad, logoSize + pad * 2, logoSize + pad * 2);
      ctx.drawImage(img, x, y, logoSize, logoSize);
      resolve();
    };
    img.onerror = reject;
    img.src = logoSrc;
  });
}

export function canvasToDataURL(canvas: HTMLCanvasElement, format: "png" | "jpg"): string {
  return canvas.toDataURL(format === "jpg" ? "image/jpeg" : "image/png", 0.95);
}

export function canvasToSVG(canvas: HTMLCanvasElement, size: number): string {
  const png = canvas.toDataURL("image/png");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><image width="${size}" height="${size}" href="${png}"/></svg>`;
}

export function downloadDataURL(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function copyCanvasImage(canvas: HTMLCanvasElement): Promise<void> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return reject(new Error("No image data"));
      try {
        if (!navigator.clipboard || !window.ClipboardItem)
          throw new Error("Clipboard unsupported");
        await navigator.clipboard.write([new window.ClipboardItem({ "image/png": blob })]);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });
}