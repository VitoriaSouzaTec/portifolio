"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, CircleDot } from "lucide-react";
import { profile } from "@/data/portfolio";
import StackSection from "@/components/hardskills";
import AlternateReverseTimeline from "@/components/education";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function AboutSection() {
  return (
    <section id="sobre" className="relative w-full py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[minmax(0,340px)_1fr] gap-10 lg:gap-16 items-start">
        {/* Foto vertical com overlay */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="h-[420px] md:h-[560px] md:sticky md:top-24"
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border-subtle panel">
            <Image
              src={profile.photo}
              alt={`Foto de ${profile.name}`}
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(47,111,237,0.25) 0%, transparent 45%, rgba(200,16,46,0.25) 100%)",
              }}
              aria-hidden="true"
            />
          </div>
        </motion.div>

        {/* Conteúdo */}
        <div className="flex flex-col gap-14">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
          >
            <span className="text-accent-blue-lt text-xs font-bold uppercase tracking-[0.3em]">
              Hello, I am
            </span>
            <h2 className="text-metal font-display text-5xl sm:text-6xl mt-2">
              {profile.name}
            </h2>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-text-secondary text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin size={15} className="text-accent-blue-lt" />
                {profile.city}
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDot size={15} className="text-accent-blue-lt" />
                {profile.availability}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-text-secondary text-sm sm:text-base leading-relaxed max-w-2xl">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <StackSection />
          <AlternateReverseTimeline />
        </div>
      </div>
    </section>
  );
}
