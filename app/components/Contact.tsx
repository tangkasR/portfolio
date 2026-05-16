"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  RiMailLine,
  RiWhatsappLine,
  RiInstagramLine,
  RiArrowRightLine,
  RiFileCopyLine,
  RiCheckLine,
  RiCodeSSlashLine,
  RiSmartphoneLine,
  RiServerLine,
  RiGlobalLine,
} from "react-icons/ri";
import type { Profile } from "@/app/lib/types";

interface Props {
  profile: Profile;
}

const SERVICES = [
  {
    icon: <RiGlobalLine size={20} />,
    title: "Web Development",
    desc: "Full-stack web apps with Next.js, React, Laravel & Node.js. From landing pages to complex SaaS platforms.",
    color: "#8b5cf6",
  },
  {
    icon: <RiSmartphoneLine size={20} />,
    title: "Mobile Development",
    desc: "Cross-platform mobile apps with Flutter & React Native. iOS and Android from a single codebase.",
    color: "#22d3ee",
  },
  {
    icon: <RiServerLine size={20} />,
    title: "API & Backend",
    desc: "Scalable REST APIs with Laravel or Node.js. MySQL, PostgreSQL, MongoDB — whatever fits best.",
    color: "#10b981",
  },
  {
    icon: <RiCodeSSlashLine size={20} />,
    title: "Code Consultation",
    desc: "Architecture reviews, code audits, tech stack advice. Get an expert second opinion on your project.",
    color: "#f59e0b",
  },
];

export default function Contact({ profile }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const up = (d = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView
      ? {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.75,
            delay: d,
            ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
          },
        }
      : {},
  });

  return (
    <section id="contact" className="py-36 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />

      {/* Big ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/8 blur-[120px] rounded-full pointer-events-none" />

      <div ref={ref} className="wrap">
        {/* Header */}
        <motion.div {...up(0)} className="mb-20 text-center">
          <div className="slabel mb-4 flex justify-center">Hire Me</div>
          <h2 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-5">
            Let&apos;s build
            <br />
            <span className="gt">something great.</span>
          </h2>
          <div className="h-px w-16 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto mb-6" />
          <p className="text-white/35 text-xl max-w-xl mx-auto leading-relaxed">
            Available for freelance projects, full-time roles, and technical
            collaborations.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              {...up(0.08 + i * 0.07)}
              whileHover={{ y: -6 }}
              data-hover
              className="card rounded-2xl p-5 text-center group"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{
                  background: `${s.color}15`,
                  border: `1px solid ${s.color}25`,
                  color: s.color,
                }}
              >
                {s.icon}
              </div>
              <h4 className="text-white font-semibold text-sm mb-2">
                {s.title}
              </h4>
              <p className="text-white/30 text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          {...up(0.2)}
          className="relative rounded-3xl overflow-hidden mb-8"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-900/60 via-violet-800/40 to-cyan-900/50" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(139,92,246,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(34,211,238,0.1) 0%, transparent 50%)",
            }}
          />
          {/* Animated border */}
          <div className="absolute inset-0 rounded-3xl border border-violet-500/20" />

          <div className="relative p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="mono text-[11px] text-violet-300/60 mb-2 uppercase tracking-widest">
                Open for opportunities
              </p>
              <h3 className="text-white text-2xl lg:text-3xl font-bold mb-1">
                Ready to start a project?
              </h3>
              <p className="text-white/40 text-sm">
                Full-time · Freelance · Consulting · Collaboration
              </p>
            </div>
            <div className="flex flex-col md:flex-shrink-0 items-center gap-3">
              <button
                onClick={copy}
                data-hover
                className="order-2 md:order-1 btn btn-o text-sm px-4 py-2.5 gap-2 w-full md:w-fit"
              >
                {copied ? (
                  <RiCheckLine size={14} className="text-green-400" />
                ) : (
                  <RiFileCopyLine size={14} />
                )}
                {copied ? "Copied!" : "Copy Email"}
              </button>
              <a
                href="/hire-me"
                data-hover
                className="order-1 md:order-2 btn btn-v text-sm w-full md:w-fit"
              >
                Start a Project <RiArrowRightLine />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: <RiMailLine size={18} />,
              label: "Email",
              value: profile.email,
              href: `mailto:${profile.email}`,
              color: "#8b5cf6",
              cta: "Email me",
            },
            {
              icon: <RiWhatsappLine size={18} />,
              label: "WhatsApp",
              value: profile.whatsapp,
              href: `https://wa.me/62${profile.whatsapp.slice(1)}`,
              color: "#10b981",
              cta: "Chat directly",
            },
            {
              icon: <RiInstagramLine size={18} />,
              label: "Instagram",
              value: `@${profile.instagram}`,
              href: `https://instagram.com/${profile.instagram}`,
              color: "#f43f5e",
              cta: "Follow me",
            },
          ].map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              data-hover
              {...up(0.25 + i * 0.08)}
              whileHover={{ y: -4 }}
              className="card p-5 rounded-2xl flex items-center gap-4 group"
            >
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors"
                style={{
                  background: `${c.color}12`,
                  border: `1px solid ${c.color}20`,
                  color: c.color,
                }}
              >
                {c.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="mono text-[10px] text-white/25 mb-0.5">
                  {c.label}
                </div>
                <div className="text-white text-sm font-medium wrap-break-word">
                  {c.value}
                </div>
              </div>
              <div className="flex items-start gap-1 mono text-[9px] text-white/20 group-hover:text-violet-300 transition-colors">
                <span>{c.cta}</span>
                <span className="-mt-px"> →</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
