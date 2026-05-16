"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { RiExternalLinkLine, RiArrowRightLine } from "react-icons/ri";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/app/lib/types";

interface Props {
  projects: Project[];
}

export default function Projects({ projects }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-36 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/15 to-transparent" />
      <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />

      <div ref={ref} className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="slabel mb-4">Selected Work</div>
            <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Projects that
              <br />
              <span className="gt">ship.</span>
            </h2>
            <div className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 mt-5" />
          </div>
          <p className="text-white/25 mono text-sm max-w-xs">
            Real products. Real users. Built from idea to deployment.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project: p,
  index: i,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: i * 0.18, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="card rounded-3xl overflow-hidden group">
        <div
          className={`grid ${
            p.mockupType === "mobile"
              ? "lg:grid-cols-[1fr_380px]"
              : "lg:grid-cols-[1fr_520px]"
          }`}
        >
          {/* Content */}
          <div className="p-8 lg:p-12 flex flex-col justify-between relative">
            {/* Top line decoration */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-violet-500/30 via-cyan-500/20 to-transparent" />

            <div>
              {/* Index + status */}
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/15 mono text-[10px] text-green-300">
                  <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />{" "}
                  Live
                </span>
                {p.featured && (
                  <span className="px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/15 mono text-[10px] text-violet-300">
                    Featured
                  </span>
                )}
                {/* <span className="mono w-1.5 h-1.5 rounded-full bg-indigo-600 opacity-5 animate-pulse"></span> */}
                <div className="flex-1 h-px bg-white/[0.04]" />
              </div>

              <h3 className="text-white text-3xl lg:text-4xl font-bold mb-2 group-hover:gt transition-all duration-500">
                {p.name}
              </h3>
              <p
                className="mono text-sm mb-5"
                style={{ color: p.color + "aa" }}
              >
                {p.tagline}
              </p>
              <p className="text-white/40 leading-relaxed mb-7 max-w-md">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 flex-row">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="btn btn-v text-[11px]! md:text-base! px-3! py-2.5! md:px-6! md:py-4! w-full md:w-fit"
              >
                Visit Site <RiExternalLinkLine size={14} />
              </a>
              <Link
                href={`/projects/${p.slug}`}
                data-hover
                className="btn btn-o text-[11px]! md:text-base! px-3! py-2.5! md:px-6! md:py-4! w-full md:w-fit"
              >
                Case Study <RiArrowRightLine size={14} />
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative overflow-hidden border-l border-white/[0.04] min-h-[280px]">
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0e0e1f]/40 z-10 pointer-events-none" />
            {p.mockupType === "mobile" ? (
              <div className="flex items-center justify-center h-full p-8 bg-gradient-to-br from-white/[0.015] to-transparent">
                <motion.div
                  style={{ y: imgY }}
                  className="relative w-52 h-[380px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl"
                >
                  <Image
                    src={p.previewImage}
                    alt={p.name}
                    fill
                    className="object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
                    }}
                  />
                </motion.div>
              </div>
            ) : (
              <motion.div style={{ y: imgY }} className="absolute inset-0">
                <Image
                  src={p.previewImage}
                  alt={p.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
