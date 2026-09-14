"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { stack } from "@/data/portfolio";

export default function StackSection() {
  useEffect(() => {
    if (typeof window !== "undefined" && !customElements.get("iconify-icon")) {
      const script = document.createElement("script");
      script.src = "https://code.iconify.design/iconify-icon/2.1.0/iconify-icon.min.js";
      script.defer = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="text-accent-blue-lt text-xs font-bold uppercase tracking-[0.3em]">
        Stack &amp; Ferramentas
      </span>

      <div className="mt-4 grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 gap-3">
        {stack.map((tech) => {
          const iconStyle = {
            ...(tech.invert ? { filter: "brightness(0) invert(1)" } : {}),
            ...(tech.color ? { color: tech.color } : {}),
          };

          return (
            <div key={tech.label} className="stack-tile" tabIndex={0}>
              <span className="stack-tooltip">{tech.label}</span>
              <iconify-icon icon={tech.icon} width="28" style={iconStyle} />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
