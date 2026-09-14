"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

const menu = [
  { label: "Start", href: "#sobre" },
  { label: "Projects", href: "#projetos" },
  { label: "Contact", href: "#contato" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HomeComponent() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden pt-16"
    >
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-16">
        {/* Foto + blob vermelho */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0.1}
          className="relative flex justify-center md:justify-start order-2 md:order-1"
        >
          <div
            className="hero-blob absolute rounded-full -z-10"
            style={{ width: "min(70vw, 380px)", height: "min(70vw, 380px)", left: "-10%" }}
            aria-hidden="true"
          />
          <div className="relative w-[70vw] max-w-[340px] md:max-w-[380px] aspect-[380/460]">
            <Image
              src={profile.photo}
              alt={`Foto de perfil de ${profile.name}`}
              fill
              sizes="(max-width: 768px) 70vw, 380px"
              priority
              className="rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        {/* Texto + menu */}
        <div className="order-1 md:order-2 flex flex-col gap-8">
          <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0.2}>
            <div className="flex items-end gap-4 flex-wrap">
              <h1 className="text-metal font-display text-[3.2rem] sm:text-7xl lg:text-8xl leading-[0.9]">
                {profile.name}
              </h1>
              <span className="font-display text-2xl sm:text-3xl text-accent-blue-lt tracking-widest pb-2">
                {profile.year}
              </span>
            </div>

            <p className="mt-4 flex items-center gap-3 text-text-secondary text-sm tracking-[0.2em] uppercase">
              <span className="w-2.5 h-2.5 bg-accent-blue inline-block" aria-hidden="true" />
              {profile.role}
            </p>
          </motion.div>

          <motion.nav
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.35}
            aria-label="Menu principal"
            className="flex flex-col gap-4"
          >
            {menu.map((item) => (
              <a key={item.label} href={item.href} className="game-menu-item">
                {item.label}
              </a>
            ))}
          </motion.nav>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Role para baixo</span>
      </div>
    </section>
  );
}
