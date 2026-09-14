"use client";

import { motion } from "framer-motion";
import { education, experience, languages } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function AlternateReverseTimeline() {
  return (
    <div className="flex flex-col gap-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        {/* Formação */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <span className="text-accent-blue-lt text-xs font-bold uppercase tracking-[0.3em]">
            Formação
          </span>

          <ol className="mt-5 space-y-7">
            {education.map((item) => (
              <li key={item.course} className="relative pl-6">
                <span className="timeline-dot absolute left-0 top-1" />
                <span className="timeline-line" />
                <h3 className="font-display text-lg tracking-wide text-text-primary">
                  {item.course}
                </h3>
                <p className="text-sm text-text-secondary mt-0.5">{item.institution}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-xs text-text-muted">{item.period}</span>
                  <span
                    className={`text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      item.status === "cursando"
                        ? "text-accent-blue-lt border-accent-blue/40 bg-accent-blue/10"
                        : "text-text-secondary border-border-subtle"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Experiência */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <span className="text-accent-blue-lt text-xs font-bold uppercase tracking-[0.3em]">
            Experiência
          </span>

          <ol className="mt-5 space-y-7">
            {experience.map((item) => (
              <li key={item.role} className="relative pl-6">
                <span className="timeline-dot absolute left-0 top-1" />
                <span className="timeline-line" />
                <h3 className="font-display text-lg tracking-wide text-text-primary">
                  {item.role}
                </h3>
                <p className="text-sm text-text-secondary mt-0.5">{item.company}</p>
                <span className="text-xs text-text-muted block mt-1.5">{item.period}</span>
                <ul className="mt-3 space-y-1.5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm text-text-secondary leading-relaxed flex gap-2">
                      <span className="text-accent-blue-lt">—</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                {item.stores && item.stores.length > 0 && (
                  <div className="mt-3">
                    <span className="text-[0.6rem] font-bold uppercase tracking-widest text-text-muted">
                      Lojas que já desenvolvi
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {item.stores.map((store) => (
                        <span key={store} className="project-tag">
                          {store}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      {/* Idiomas */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="max-w-md"
      >
        <span className="text-accent-blue-lt text-xs font-bold uppercase tracking-[0.3em]">
          Idiomas
        </span>

        <div className="mt-5 space-y-4">
          {languages.map((lang) => (
            <div key={lang.name}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-text-primary font-medium">{lang.name}</span>
                <span className="text-text-muted text-xs">{lang.level}%</span>
              </div>
              <div className="lang-bar-track">
                <motion.div
                  className="lang-bar-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
