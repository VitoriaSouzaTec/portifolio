"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, Send, Download } from "lucide-react";
import { profile, socials } from "@/data/portfolio";

const iconMap = { github: Github, linkedin: Linkedin, instagram: Instagram, mail: Mail };

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Contact() {
  return (
    <section id="contato" className="relative py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Foto + redes */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <div className="relative w-36 h-36 rounded-full overflow-hidden border border-border-subtle panel">
              <Image
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <h3 className="font-display text-2xl mt-4 text-text-primary">{profile.name}</h3>
            <p className="text-text-secondary text-sm mt-1">{profile.role}</p>

            <nav aria-label="Redes sociais" className="mt-8 w-full max-w-xs">
              {socials.map((social) => {
                const Icon = iconMap[social.icon] ?? Mail;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith("http") ? "_blank" : undefined}
                    rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="social-row-item"
                  >
                    <span className="social-row-icon">
                      <Icon size={17} />
                    </span>
                    <span className="text-sm">{social.username}</span>
                  </a>
                );
              })}
            </nav>

            <a href={profile.resumeUrl} download className="btn-primary mt-8">
              <Download size={17} />
              Baixar currículo (PDF)
            </a>
          </motion.div>

          {/* Thank you */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-center md:text-right"
          >
            <h2 className="text-metal font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.9]">
              Entre em contato 
            </h2>
          
          </motion.div>
        </div>

        {/* Formulário */}
        <motion.form
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          action="https://formspree.io/f/xrbybnbz"
          method="POST"
          className="panel p-6 sm:p-8 mt-16 space-y-5"
        >
          <h3 className="font-display text-xl text-text-primary tracking-wide">
            Envie uma mensagem
          </h3>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              required
              className="w-full h-12 px-4 rounded-md border border-border-subtle bg-bg-panel focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 outline-none placeholder-text-muted text-text-primary transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Seu e-mail"
              required
              className="w-full h-12 px-4 rounded-md border border-border-subtle bg-bg-panel focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 outline-none placeholder-text-muted text-text-primary transition-colors"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Assunto"
            required
            className="w-full h-12 px-4 rounded-md border border-border-subtle bg-bg-panel focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 outline-none placeholder-text-muted text-text-primary transition-colors"
          />

          <textarea
            name="message"
            placeholder="Sua mensagem..."
            rows={5}
            required
            className="w-full p-4 rounded-md border border-border-subtle bg-bg-panel focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 outline-none placeholder-text-muted text-text-primary transition-colors resize-none"
          />

          <button type="submit" className="btn-primary">
            Enviar mensagem
            <Send size={16} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
