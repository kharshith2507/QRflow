import { motion } from "framer-motion";
import { Accordion, type AccordionItemData } from "./ui";

const ITEMS: AccordionItemData[] = [
  {
    id: "free",
    question: "Is QRFlow really free?",
    answer: "Yes. Every feature is free with no sign-up, no watermark, and unlimited downloads.",
  },
  {
    id: "privacy",
    question: "Is my data private?",
    answer: "All QR codes are generated locally in your browser. Nothing is uploaded to a server.",
  },
  {
    id: "logo",
    question: "Can I add a logo?",
    answer: "Absolutely. Drop your logo into the customizer and use High error correction for the best scan reliability.",
  },
  {
    id: "print",
    question: "Are the QR codes print-ready?",
    answer: "Yes — export as SVG for crisp vector output at any size, ideal for print and large formats.",
  },
  {
    id: "dynamic",
    question: "Are these dynamic QR codes?",
    answer: "QRFlow generates static codes that never expire. Content is encoded directly, so no server or subscription is required.",
  },
  {
    id: "commercial",
    question: "Can I use QRFlow commercially?",
    answer: "Yes. There are no licensing fees or attribution requirements — use your codes on products, packaging, or marketing however you like.",
  },
  {
    id: "edit",
    question: "Can I edit a code after downloading it?",
    answer: "Not the file itself, since the content is baked into the pattern. Adjust the details in the generator and re-export instead — it takes seconds.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="px-5 md:px-8 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <span className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand mb-3">
            FAQ
          </span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] tracking-[-0.03em] text-ink leading-[1.15]">
            Frequently asked.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <Accordion items={ITEMS} />
        </motion.div>
      </div>
    </section>
  );
}