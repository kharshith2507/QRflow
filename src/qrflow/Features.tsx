import { motion } from "framer-motion";
import {
  Zap,
  Download,
  Image as ImageIcon,
  Frame,
  Maximize2,
  Gauge,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

const FEATURES: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Zap, title: "Instant preview", desc: "Codes render as you type — no waiting, no spinner." },
  { icon: Download, title: "Unlimited downloads", desc: "Export as many codes as you need, at no cost." },
  { icon: ImageIcon, title: "Custom branding", desc: "Drop your logo right into the center of the code." },
  { icon: Frame, title: "Vector export", desc: "Crisp SVG output for print and large-format use." },
  { icon: Maximize2, title: "High resolution", desc: "Scale up to 600px without losing scan reliability." },
  { icon: Gauge, title: "Offline processing", desc: "Every code is generated on-device — nothing is sent anywhere." },
  { icon: Smartphone, title: "Responsive design", desc: "Comfortable to use on phones, tablets, and desktops." },
  { icon: Sparkles, title: "No watermark", desc: "Every export is clean and ready to publish." },
];

export function Features() {
  return (
    <section id="features" className="px-5 md:px-8 py-24 md:py-32 bg-surface-2/60">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand mb-3">
            Features
          </span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] tracking-[-0.03em] text-ink leading-[1.15]">
            Built for real use,
            <br />
            not just a demo.
          </h2>
          <p className="mt-4 text-[17px] text-muted-ink leading-[1.6]">
            Every detail is tuned for codes you'll actually ship — to print, to product, to production.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
                className="perspective-1000 h-full"
              >
                <Tilt3D max={6} lift={5} scale={1.015} className="rounded-[20px] h-full">
                  <div className="group bg-surface border border-line rounded-[20px] p-6 hover:shadow-[var(--shadow-lift)] hover:border-brand/20 transition-[border-color,box-shadow] duration-300 h-full">
                    <div className="w-10 h-10 rounded-xl bg-brand-soft grid place-items-center text-brand mb-5 group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg font-semibold text-ink tracking-[-0.03em] leading-[1.15]">{f.title}</h3>
                    <p className="text-[14px] text-muted-ink mt-1.5 leading-[1.6]">{f.desc}</p>
                  </div>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}