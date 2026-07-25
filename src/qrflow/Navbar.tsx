import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "./ui";
import { ThemeToggle } from "./ThemeToggle";
import { useScrolled, useActiveSection } from "./hooks";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#generator", label: "Generator" },
  { href: "#templates", label: "Templates" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const scrolled = useScrolled(8);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.href.replace("#", "")));

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-3">
      <motion.nav
        initial={false}
        animate={{
          maxWidth: scrolled ? 960 : 1200,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={cn(
          "w-full transition-all duration-300 rounded-full",
          scrolled
            ? "bg-surface/80 backdrop-blur-xl border border-line shadow-[var(--shadow-card)]"
            : "bg-surface/40 backdrop-blur-sm border border-transparent",
        )}
      >
        <div className="flex items-center justify-between pl-4 pr-2 py-2">
          <a
            href="#top"
            className="flex items-center gap-2 focus-ring rounded-full pr-3 transition-transform hover:scale-[1.02]"
            aria-label="QRFlow home"
          >
            <Logo />
            <span className="font-display font-bold text-[17px] tracking-[-0.03em] text-ink">
              QRFlow
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1 font-display text-[13px] font-medium tracking-[0.01em] text-muted-ink">
            {LINKS.map((l) => {
              const isActive = active === l.href.replace("#", "");
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative px-3 py-1.5 rounded-full transition-colors duration-200",
                    isActive ? "text-ink" : "hover:text-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-hover rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#generator"
              className="hidden sm:inline-flex items-center gap-1.5 bg-ink text-background text-[13px] font-display font-semibold tracking-[0.02em] pl-4 pr-3 py-2 rounded-full hover:bg-brand transition-colors focus-ring"
            >
              Generate
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden w-9 h-9 grid place-items-center rounded-full border border-line hover:bg-hover transition-colors focus-ring"
            >
              {menuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden px-2 pb-3 pt-1 flex flex-col gap-1 font-display text-sm tracking-[0.01em]">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2 rounded-full text-ink hover:bg-hover"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </motion.nav>
    </header>
  );
}