import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

const TEMPLATES = [
  { icon: "🌐", name: "Portfolio site", desc: "Route visitors to your personal site.", type: "Website" },
  { icon: "📶", name: "Guest Wi-Fi", desc: "One-tap Wi-Fi access for guests.", type: "Wi-Fi" },
  { icon: "👤", name: "Business card", desc: "Save contact instantly to phone.", type: "vCard" },
  { icon: "💳", name: "UPI payment", desc: "Accept payments with a single scan.", type: "UPI" },
  { icon: "📅", name: "Calendar event", desc: "Add an event to any calendar app.", type: "Event" },
  { icon: "🟢", name: "WhatsApp chat", desc: "Open a chat with a prefilled message.", type: "WhatsApp" },
  { icon: "📍", name: "Store location", desc: "Send visitors to your Google Maps pin.", type: "Maps" },
  { icon: "🔗", name: "Social profile", desc: "Grow followers with one tap.", type: "Social" },
];

export function TemplatesSection() {
  return (
    <section id="templates" className="px-5 md:px-8 py-24 md:py-28 bg-surface-2/60">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-xl">
            <span className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand mb-3">
              Templates
            </span>
            <h2 className="font-display font-bold text-3xl md:text-[40px] tracking-[-0.03em] text-ink leading-[1.15]">
              Start from a template.
            </h2>
            <p className="mt-3 text-[17px] text-muted-ink leading-[1.6]">
              Curated starting points for common use cases — fully editable.
            </p>
          </div>
          <a
            href="#generator"
            className="text-[13px] font-semibold text-ink hover:text-brand transition-colors inline-flex items-center gap-1 self-start md:self-auto"
          >
            Start from scratch <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEMPLATES.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: "easeOut" }}
              className="perspective-1000"
            >
              <Tilt3D max={7} lift={6} scale={1.02} className="block rounded-[20px] h-full">
                <a
                  href="#generator"
                  className="group bg-surface border border-line rounded-[20px] p-6 hover:border-brand/30 hover:shadow-[var(--shadow-lift)] transition-[border-color,box-shadow] duration-300 block focus-ring h-full"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-surface-2 grid place-items-center text-xl group-hover:scale-110 group-hover:bg-brand-soft transition-all duration-300">
                      <span>{t.icon}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-subtle group-hover:text-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold text-ink tracking-[-0.03em] leading-[1.15]">{t.name}</h3>
                  <p className="text-[13px] text-muted-ink mt-1.5 leading-[1.6]">{t.desc}</p>
                  <div className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-subtle">
                    {t.type}
                  </div>
                </a>
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}