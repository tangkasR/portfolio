"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  RiArrowDownLine,
  RiGithubLine,
  RiInstagramLine,
  RiMailLine,
  RiExternalLinkLine,
} from "react-icons/ri";
import Image from "next/image";
import type { Profile } from "@/app/lib/types";

const ROLES = [
  "Fullstack Web Developer",
  "Mobile Developer",
  "React / Next.js",
  "Laravel / PHP",
  "Flutter / RN",
];

interface Props {
  profile: Profile;
}

export default function Hero({ profile }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setRoleIdx((i) => (i + 1) % ROLES.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  const socials = [
    {
      icon: <RiInstagramLine size={17} />,
      href: `https://instagram.com/${profile.instagram}`,
      label: "Instagram",
    },
    {
      icon: <RiGithubLine size={17} />,
      href: `https://github.com/${profile.github}`,
      label: "GitHub",
    },
    {
      icon: <RiMailLine size={17} />,
      href: `mailto:${profile.email}`,
      label: "Email",
    },
  ];

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Layered backgrounds ── */}
      <div className="absolute inset-0 bg-mesh-hero" />
      <div className="absolute inset-0 grid-overlay" />

      {/* ── Animated blobs ── */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute top-32 right-12 w-[480px] h-[480px] rounded-full bg-violet-600/8 blur-[100px] pointer-events-none a-morph"
      />
      <div
        className="absolute bottom-20 left-8 w-80 h-80 rounded-full bg-cyan-500/6 blur-[80px] pointer-events-none a-float"
        style={{ animationDelay: "-3s" }}
      />

      {/* ── Orbital ring system (top right) ── */}
      <div
        className="absolute top-24 right-24 hidden xl:block pointer-events-none"
        style={{ width: 320, height: 320 }}
      >
        <div className="absolute inset-0 rounded-full border border-violet-500/10 a-spin" />
        <div className="absolute inset-8 rounded-full border border-violet-500/6 a-spinr" />
        <div
          className="absolute inset-16 rounded-full border border-cyan-500/8 a-spin"
          style={{ animationDuration: "14s" }}
        />
        {/* Orbiting dots */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full"
            style={{
              animation: `orbit ${10 + i * 3}s linear infinite`,
              animationDelay: `${-i * 2.5}s`,
            }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
              style={{
                background:
                  i % 2 === 0 ? "rgba(139,92,246,0.8)" : "rgba(34,211,238,0.8)",
                boxShadow: `0 0 8px ${
                  i % 2 === 0 ? "rgba(139,92,246,0.6)" : "rgba(34,211,238,0.6)"
                }`,
              }}
            />
          </div>
        ))}
      </div>

      {/* ── Vertical label ── */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden 2xl:flex flex-col items-center gap-3 pointer-events-none">
        <div
          className="mono text-[9px] text-white/10 tracking-[0.4em] uppercase"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          tr.codes · fullstack web &amp; mobile developer
        </div>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-violet-500/30 to-transparent" />
      </div>

      {/* ── Main content ── */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-10 w-full wrap pt-28 pb-20"
      >
        <div className="grid lg:grid-cols-[1fr_420px] gap-16 xl:gap-24 items-center">
          {/* LEFT */}
          <div className="order-2 lg:order-1">
            {/* Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 mb-7 px-3.5 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] mono text-[11px] text-white/35"
            >
              <span className="relative w-1.5 h-1.5 flex-shrink-0">
                <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-60" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-green-400 block" />
              </span>
              Available · {profile.location}
            </motion.div>

            {/* Name with glitch */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.95] mb-3 select-none">
                <span className="text-white glitch" data-text="Tangkas">
                  Tangkas
                </span>
                <br />
                <span className="gt glitch" data-text="Risdianto">
                  Risdianto
                </span>
              </h1>
              <p className="text-white/25 text-xl font-light mb-1">
                {profile.degree}
              </p>
            </motion.div>

            {/* Rotating role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 my-5"
            >
              <div className="h-px w-8 bg-violet-500/50" />
              <div className="h-6 overflow-hidden">
                <AnimatedRole role={ROLES[roleIdx]} />
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/40 text-lg leading-relaxed max-w-lg mb-9"
            >
              {profile.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-9"
            >
              <a href="/#projects" data-hover className="btn btn-v">
                View Work <RiExternalLinkLine />
              </a>
              <a href="/hire-me" data-hover className="btn btn-o">
                Hire Me
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex items-center gap-3"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.025] text-white/30 hover:text-white hover:border-violet-500/30 hover:bg-violet-500/8 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
              <div className="h-px w-8 bg-white/[0.06]" />
              <span className="mono text-[10px] text-white/15">
                {profile.email}
              </span>
            </motion.div>
          </div>

          {/* RIGHT — Photo card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="order-1 lg:order-2 flex justify-center pt-24 lg:pt-0"
          >
            <div className="relative w-80 laptop:w-80 h-[400px] laptop:h-[460px]">
              {/* Glow */}
              <div className="absolute inset-4 rounded-3xl bg-violet-600/25 blur-3xl animate-pulse" />

              {/* Corner decorations */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-violet-400/60 rounded-tl-lg" />
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-cyan-400/40 rounded-tr-lg" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-cyan-400/40 rounded-bl-lg" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-violet-400/60 rounded-br-lg" />

              {/* Photo frame */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/[0.07] glow-border-violet">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#06060f] via-[#06060f]/80 to-transparent" />
                <div className="absolute bottom-14 left-5 right-5">
                  <p className="text-white font-bold leading-tight">
                    {profile.name}
                  </p>
                  <p className="mono text-[9px] text-violet-300/70 mt-0.5">
                    {profile.title}
                  </p>
                </div>
                {/* Scan line on photo */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
                  }}
                />
              </div>

              {/* Floating badge: undangan nikah */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.5,
                  ease: "easeInOut",
                }}
                className="hidden lg:block card w-[400px] absolute -left-12 top-16  rounded-2xl px-4 py-3"
              >
                {/* <p className="mono text-[9px] text-white/30 mb-1.5">
                  Core Stack
                </p> */}
                <div className="flex gap-1.5">
                  {["⬡", "⬡", "⬡", "⬡"].map((_, i) => (
                    <span
                      key={i}
                      className="tracking-widest w-full px-2 py-1 rounded-md bg-violet-500/20 border border-violet-500/20 flex items-center justify-center text-white text-[8px]"
                    >
                      {["NEXT JS", "LARAVEL", "FLUTTER", "REACT NATIVE"][i]}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Floating badge: stack */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -right-10 bottom-10 lg:bottom-24 card rounded-2xl px-4 py-3"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="mono text-[9px] text-white/30">
                    Currently at
                  </span>
                </div>
                <p className="text-white text-sm font-bold">AIS Technology</p>
                <p className="mono text-[10px] text-violet-300/60">
                  Asia · Oct 2024
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll arrow */}
        <motion.a
          href="/#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
          data-hover
        >
          <span className="mono text-[9px] text-white/15 tracking-[0.3em] uppercase">
            explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-white/20 group-hover:border-violet-500/30 group-hover:text-violet-400 transition-all"
          >
            <RiArrowDownLine size={13} />
          </motion.div>
        </motion.a>
      </motion.div>
    </section>
  );
}

function AnimatedRole({ role }: { role: string }) {
  return (
    <motion.span
      key={role}
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -24, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="block mono text-[12px] text-violet-400/70 uppercase tracking-widest"
    >
      {role}
    </motion.span>
  );
}
