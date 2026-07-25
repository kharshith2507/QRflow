import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useQRCode } from "./hooks";
import { Tilt3D } from "./Tilt3D";
import { QRCube3D } from "./QRCube3D";

const HERO_CUSTOMIZATION = {
  fgColor: "#0F172A",
  bgColor: "#FFFFFF",
  transparent: false,
  size: 220,
  margin: 2,
  errorLevel: "M" as const,
  logo: null,
};

export function Hero() {
  const { canvasRef } = useQRCode("https://qrflow.app", HERO_CUSTOMIZATION);
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative pt-36 pb-24 md:pt-44 md:pb-32 px-5 md:px-8 overflow-hidden">
      {/* soft radial + decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 preserve-3d">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,71,65,0.06),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
        <div className="absolute top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-brand/8 blur-3xl [animation:var(--animate-drift)]" />
        <div className="absolute top-64 -left-24 w-[22rem] h-[22rem] rounded-full bg-accent-indigo/8 blur-3xl [animation:var(--animate-drift)] [animation-delay:-4s]" />

        {/* orbiting QR-pixel accents, purely decorative depth cue */}
        <div className="hidden md:block absolute right-[8%] top-[18%] w-2.5 h-2.5 rounded-[3px] bg-brand/40 [animation:var(--animate-orbit)] [--orbit-r:140px]" />
        <div className="hidden md:block absolute right-[8%] top-[18%] w-1.5 h-1.5 rounded-[2px] bg-accent-indigo/40 [animation:var(--animate-orbit)] [--orbit-r:90px] [animation-duration:12s] [animation-direction:reverse]" />
        <div className="hidden md:block absolute right-[8%] top-[18%] w-1 h-1 rounded-full bg-success/50 [animation:var(--animate-orbit)] [--orbit-r:190px] [animation-duration:26s]" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_1fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand bg-brand-soft border border-brand/10 px-3 py-1.5 rounded-full mb-7">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
            No account needed — runs entirely in your browser
          </span>
          <h1 className="font-display font-bold text-[44px] sm:text-[56px] md:text-[64px] leading-[1.05] tracking-[-0.04em] text-ink">
            Design better
            <br />
            <span className="bg-gradient-to-r from-brand to-accent-indigo bg-clip-text text-transparent">
              QR codes.
            </span>
          </h1>
          <p className="mt-7 text-[17px] md:text-lg text-muted-ink leading-[1.6] max-w-lg">
            Websites, Wi-Fi, contacts, payments, social, events — style it, drop in
            your logo, and export a print-ready file. Nothing ever leaves your device.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#generator"
              className="group inline-flex items-center gap-2 bg-ink text-background text-[15px] font-display font-semibold tracking-[0.02em] pl-6 pr-5 py-3.5 rounded-full hover:bg-brand transition-all duration-300 hover:-translate-y-[1px] hover:shadow-[var(--shadow-glow)] focus-ring"
            >
              Generate QR
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} />
            </a>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 bg-surface border border-line text-ink font-display font-semibold tracking-[0.02em] px-6 py-3.5 rounded-full hover:border-ink transition-all duration-300 hover:-translate-y-[1px] focus-ring text-[15px]"
            >
              Explore templates
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs text-subtle">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              12 QR types
            </div>
            <div>PNG · JPG · SVG export</div>
            <div className="hidden sm:block">Works offline</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="flex justify-center md:justify-end perspective-1000"
        >
          <div className="relative">
            {/* soft shadow behind */}
            <div className="absolute inset-8 bg-gradient-to-br from-brand/20 to-accent-indigo/20 rounded-[32px] blur-2xl -z-10" />

            {/* subtle floating 3D glass cube, decorative depth accent */}
            {!reduceMotion && (
              <QRCube3D className="hidden lg:block absolute -top-16 -right-14 w-40 h-40 -z-10 opacity-90" />
            )}

            {/* exploded corner markers floating at depth, behind the card */}
            <div aria-hidden="true" className="absolute -inset-3 -z-10 preserve-3d pointer-events-none">
              <div className="absolute -top-3 -left-3 w-7 h-7 rounded-md border-2 border-brand/30 [animation:var(--animate-drift)]" style={{ transform: "translateZ(-40px)" }} />
              <div className="absolute -bottom-4 -right-2 w-9 h-9 rounded-md border-2 border-accent-indigo/25 [animation:var(--animate-drift)] [animation-delay:-3s]" style={{ transform: "translateZ(-60px)" }} />
              <div className="absolute -bottom-3 -left-6 w-4 h-4 rounded-sm bg-success/20 [animation:var(--animate-drift)] [animation-delay:-6s]" style={{ transform: "translateZ(-30px)" }} />
            </div>

            <Tilt3D max={9} lift={12} className="[animation:var(--animate-floaty)] rounded-[28px]">
              <div className="bg-surface border border-line rounded-[28px] shadow-[var(--shadow-lift)] p-8">
                <div className="flex items-center justify-between mb-5 text-[11px] font-semibold uppercase tracking-wider text-subtle">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Preview
                  </span>
                  <span>qrflow.app</span>
                </div>
                <div className="w-[220px] h-[220px] grid place-items-center bg-white rounded-2xl">
                  <canvas ref={canvasRef} role="img" aria-label="QRFlow demo QR code" />
                </div>
                <div className="mt-5 flex items-center justify-between text-[11px] text-muted-ink">
                  <span>PNG · 512×512</span>
                  <span className="text-brand font-semibold">Ready</span>
                </div>
              </div>
            </Tilt3D>
          </div>
        </motion.div>
      </div>
    </section>
  );
}