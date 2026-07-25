import { Github, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "./ui";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#templates", label: "Templates" },
  { href: "#faq", label: "FAQ" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="px-5 md:px-8 pt-20 pb-12 border-t border-line">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12"
      >
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Logo size={26} />
            <span className="font-display font-bold tracking-[-0.03em] text-ink">QRFlow</span>
          </div>
          <p className="text-sm text-muted-ink leading-[1.6] max-w-xs">
            QR codes generated entirely in your browser — no uploads, no watermark, no limits.
          </p>
        </div>

        <div className="text-sm">
          <h4 className="font-sans font-semibold text-ink mb-4 text-[13px] uppercase tracking-wider">
            Product
          </h4>
          <ul className="space-y-2.5 text-muted-ink">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="hover:text-ink transition-colors inline-flex items-center gap-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:text-right">
          <div className="flex md:justify-end gap-2 mb-4">
            {[
              { href: "https://github.com/kharshith2507", label: "GitHub", icon: Github },
              { href: "mailto:k.harshtih5555@gmail.com", label: "Email", icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-9 h-9 grid place-items-center rounded-full border border-line text-muted-ink hover:text-ink hover:border-ink transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} />
              </a>
            ))}
          </div>
          <p className="text-xs text-subtle">Designed &amp; built by Harshith</p>
          <p className="text-xs text-subtle mt-1">Made with React &amp; TypeScript · © 2026 QRFlow</p>
        </div>
      </motion.div>
    </footer>
  );
}