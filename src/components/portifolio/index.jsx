"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";

const sizeClasses = {
  tall: "sm:col-span-1 lg:row-span-2",
  wide: "sm:col-span-2",
  normal: "",
};

export default function CarouselProjetos() {
  return (
    <section id="projetos" className="relative py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h2 className="text-metal font-display text-4xl sm:text-5xl">
            Meus Projetos 
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px] gap-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`project-card ${sizeClasses[project.size] || ""}`}
            >
              <img src={project.image} alt={project.title} loading="lazy" />

              <div className="project-overlay">
                <h3 className="font-display text-lg tracking-wide text-text-primary">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-text-secondary leading-relaxed mt-2 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center gap-2 mt-3">
                  {project.deployUrl && (
                    <a
                      href={project.deployUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <ExternalLink size={12} />
                      Deploy
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn ghost"
                    >
                      <Github size={12} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
