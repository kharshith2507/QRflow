import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- Logo ---------- */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="url(#qrflow-g)" />
      <rect x="7" y="7" width="6" height="6" rx="1.2" fill="white" />
      <rect x="19" y="7" width="6" height="6" rx="1.2" fill="white" />
      <rect x="7" y="19" width="6" height="6" rx="1.2" fill="white" />
      <rect x="19" y="19" width="3" height="3" rx="0.6" fill="white" />
      <defs>
        <linearGradient id="qrflow-g" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--accent-indigo)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------- Button ---------- */
type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantCls: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_1px_2px_rgba(27,31,30,0.08),0_1px_1px_rgba(0,71,65,0.15)] hover:bg-brand-hover hover:shadow-[var(--shadow-glow)] active:bg-brand-active",
  secondary: "bg-surface border border-line text-ink hover:border-brand/50 hover:text-brand hover:shadow-[var(--shadow-card)]",
  ghost: "text-ink hover:bg-hover",
  danger: "bg-danger text-white hover:opacity-90",
};

const sizeCls: Record<Size, string> = {
  sm: "text-[13px] px-3.5 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-[15px] px-6 py-3",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-display font-semibold tracking-[0.02em]",
        "transition-[transform,box-shadow,background,color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-[1.5px] active:translate-y-0 active:scale-[0.98] focus-ring",
        variantCls[variant],
        sizeCls[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
);
Button.displayName = "Button";

/* ---------- Chip ---------- */
interface ChipProps {
  label: string;
  icon?: string;
  active?: boolean;
  onClick: () => void;
}

export function Chip({ label, icon, active, onClick }: ChipProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "font-display text-[13px] font-medium tracking-[0.02em] px-3.5 py-1.5 rounded-full border transition-all duration-200 focus-ring",
        active
          ? "bg-brand text-white border-brand shadow-[0_4px_12px_-4px_rgba(0,71,65,0.4)]"
          : "bg-surface border-line text-muted-ink hover:border-brand/40 hover:text-ink",
      )}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {label}
    </button>
  );
}

/* ---------- Card ---------- */
export function Card({
  children,
  className,
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-surface border border-line rounded-[24px] shadow-[var(--shadow-card)]",
        hover &&
          "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] hover:border-brand/20",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ---------- Accordion ---------- */
export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionItemData[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-surface border border-line rounded-2xl overflow-hidden transition-shadow duration-200 hover:shadow-[var(--shadow-card)]"
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`panel-${item.id}`}
              onClick={() => setOpenId(open ? null : item.id)}
              className="w-full flex items-center justify-between px-6 py-5 text-left font-display font-semibold tracking-[-0.03em] leading-[1.15] text-ink focus-ring"
            >
              <span className="pr-6">{item.question}</span>
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex-shrink-0 grid place-items-center w-8 h-8 rounded-full bg-surface-2 text-muted-ink"
              >
                <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
              </motion.span>
            </button>
            <motion.div
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div
                id={`panel-${item.id}`}
                className="px-6 pb-5 text-[15px] text-muted-ink leading-[1.6]"
              >
                {item.answer}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}