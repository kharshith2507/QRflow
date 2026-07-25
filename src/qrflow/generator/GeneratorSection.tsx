import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TypeSelector } from "./TypeSelector";
import { GeneratorForm } from "./GeneratorForm";
import { CustomizationPanel } from "./CustomizationPanel";
import { PreviewPanel } from "./PreviewPanel";
import { buildContent } from "../contentBuilders";
import type { FieldValues, QRCustomization, QRTypeKey } from "../types";

const DEFAULT_CUSTOMIZATION: QRCustomization = {
  fgColor: "#0F172A",
  bgColor: "#FFFFFF",
  transparent: false,
  size: 320,
  margin: 2,
  errorLevel: "M",
  logo: null,
};

export function GeneratorSection() {
  const [type, setType] = useState<QRTypeKey>("website");
  const [valuesByType, setValuesByType] = useState<Record<QRTypeKey, FieldValues>>(
    {} as Record<QRTypeKey, FieldValues>,
  );
  const [customization, setCustomization] = useState<QRCustomization>(DEFAULT_CUSTOMIZATION);

  const values = valuesByType[type] ?? {};

  const setFieldValue = (id: string, value: string) => {
    setValuesByType((prev) => ({
      ...prev,
      [type]: { ...(prev[type] ?? {}), [id]: value },
    }));
  };

  const patchCustomization = (patch: Partial<QRCustomization>) =>
    setCustomization((prev) => ({ ...prev, ...patch }));

  const content = useMemo(() => buildContent(type, values), [type, values]);

  return (
    <section id="generator" className="px-5 md:px-8 py-24 md:py-28">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand mb-3">
            Generator
          </span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] tracking-[-0.03em] text-ink leading-[1.15]">
            Design your code.
          </h2>
          <p className="mt-3 text-[17px] text-muted-ink leading-[1.6]">
            Pick a type, add content, and tweak the design. Everything updates in real time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6 md:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="bg-surface border border-line rounded-[20px] p-6 md:p-8 shadow-[var(--shadow-card)] space-y-8"
          >
            <TypeSelector value={type} onChange={setType} />
            <div className="h-px bg-line" />
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.14em] text-subtle mb-3">
                CONTENT
              </h3>
              <GeneratorForm type={type} values={values} onChange={setFieldValue} />
            </div>
            <div className="h-px bg-line" />
            <CustomizationPanel value={customization} onChange={patchCustomization} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
          >
            <PreviewPanel type={type} content={content} customization={customization} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}