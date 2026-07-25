import { motion } from "framer-motion";

const STEPS = [
  { n: "01", title: "Choose type", desc: "Website, Wi-Fi, contact card, payment, and more." },
  { n: "02", title: "Customize", desc: "Colors, size, logo, and error correction — live." },
  { n: "03", title: "Download", desc: "Export as PNG, JPG, or SVG — no watermark." },
];

export function HowItWorks() {
  return (
    <section className="px-5 md:px-8 py-24 md:py-28">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand mb-3">
            How it works
          </span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] tracking-[-0.03em] leading-[1.15] text-ink">
            Three steps. That's it.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
              className="bg-surface border border-line rounded-[20px] p-8 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] transition-all duration-300"
            >
              <div className="font-display font-bold text-4xl tracking-[-0.03em] bg-gradient-to-br from-brand to-accent-indigo bg-clip-text text-transparent">
                {s.n}
              </div>
              <h3 className="font-semibold text-ink text-lg mt-5 tracking-[-0.03em] leading-[1.15]">{s.title}</h3>
              <p className="text-[15px] text-muted-ink mt-2 leading-[1.6]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}