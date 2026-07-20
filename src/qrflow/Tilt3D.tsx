import { useCallback, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** max rotation in degrees */
  max?: number;
  /** how far the glare/content lifts toward the viewer, in px */
  lift?: number;
  glare?: boolean;
  scale?: number;
  style?: CSSProperties;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Wraps children in a perspective card that tilts toward the pointer,
 * with an optional light-glare sweep. Pure CSS transforms driven by
 * pointer events — no extra dependency, respects reduced-motion.
 */
export function Tilt3D({
  children,
  className,
  max = 10,
  lift = 0,
  glare = true,
  scale = 1.015,
  style,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rotY = (px - 0.5) * max * 2;
        const rotX = (0.5 - py) * max * 2;
        el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(${lift}px) scale3d(${scale}, ${scale}, ${scale})`;
        if (glareRef.current) {
          glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${
            py * 100
          }%, rgba(255,255,255,0.35), transparent 55%)`;
          glareRef.current.style.opacity = "1";
        }
      });
    },
    [max, lift, scale],
  );

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1,1,1)";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("relative [transform-style:preserve-3d] transition-transform duration-300 ease-out will-change-transform", className)}
      style={style}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
