/* eslint-disable react-hooks/immutability */
"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import {
  RiVerifiedBadgeLine,
  RiAwardLine,
  RiDownloadLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from "react-icons/ri";
import { SiJavascript, SiPython } from "react-icons/si";
import type { Certification } from "@/app/lib/types";
import Link from "next/link";

interface Props {
  certifications: Certification[];
}

const ICONS: Record<string, React.ReactNode> = {
  javascript: <SiJavascript size={26} />,
  python: <SiPython size={26} />,
  award: <RiAwardLine size={26} />,
};

const CARD_WIDTH = 340;
const CARD_GAP = 24;
const CARD_STEP = CARD_WIDTH + CARD_GAP;
const AUTOPLAY_INTERVAL = 3200;

function CertCard({
  c,
  onMouseEnter,
  onMouseLeave,
}: {
  c: Certification;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      className="card rounded-3xl p-7 h-full relative overflow-hidden border border-white/[0.04] hover:border-white/[0.08] transition-all duration-500 group"
      style={{ width: CARD_WIDTH, flexShrink: 0 }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${c.skillColor}, transparent)`,
        }}
      />
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"
        style={{ background: `${c.skillColor}20` }}
      />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_top_left,white,transparent_40%)]" />
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-xl transition-transform duration-500 group-hover:scale-110"
            style={{
              background: `${c.skillColor}15`,
              border: `1px solid ${c.skillColor}25`,
              color: c.skillColor,
            }}
          >
            {ICONS[c.icon] ?? <RiAwardLine size={26} />}
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/15">
            <RiVerifiedBadgeLine className="text-emerald-400" size={11} />
            <span className="mono text-[10px] text-emerald-300">Verified</span>
          </div>
        </div>

        <div className="mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mono text-[10px] border"
            style={{
              color: c.skillColor,
              borderColor: `${c.skillColor}25`,
              background: `${c.skillColor}10`,
            }}
          >
            {c.category}
          </span>
        </div>

        <h3 className="text-white font-bold text-xl leading-snug mb-2">
          {c.title}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-1 rounded-full bg-white/15" />
          <p className="mono text-[11px] text-white/25">{c.issuer}</p>
          <div className="w-1 h-1 rounded-full bg-white/15" />
          <p className="mono text-[11px] text-white/25">
            {c.issuedAt?.slice(0, 4)}
          </p>
        </div>

        <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
          {c.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {c.skills?.map((skill: string) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-lg text-[10px] mono border border-white/[0.06] bg-white/[0.03] text-white/45"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-5 border-t border-white/[0.04]">
          <div>
            <p className="mono text-[8px] text-white/20 uppercase tracking-wider mb-1">
              Credential ID
            </p>
            <p className="mono text-[12px] text-white/45">{c.credentialId}</p>
          </div>
          <Link
            href={c.certificateUrl || "#"}
            target="_blank"
            data-hover
            className="group/btn flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.05] hover:border-violet-500/20 transition-all duration-300"
          >
            <RiDownloadLine
              size={13}
              className="text-white/35 group-hover/btn:text-violet-300 transition-colors"
            />
            <span className="mono text-[11px] text-white/35 group-hover/btn:text-white transition-colors">
              Certificate
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Certifications({ certifications }: Props) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const total = certifications.length;

  // 5× clone — gives plenty of buffer on both sides before teleport
  const items = [
    ...certifications,
    ...certifications,
    ...certifications,
    ...certifications,
    ...certifications,
  ];

  // We anchor at the 2nd copy (abs index = total) as our "position 0"
  const START_ABS = total;

  const x = useMotionValue(-(START_ABS * CARD_STEP));
  // currentAbsIdx = absolute index into the flat `items` array
  const currentAbsIdx = useRef(START_ABS);
  const [activeIdx, setActiveIdx] = useState(0); // 0..total-1
  const isDragging = useRef(false);
  const isAnimating = useRef(false);
  const isPaused = useRef(false);
  const autoplayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ─── Navigate to an absolute position, then silently teleport back to
  //     the middle copy so we always have equal room left and right ──────────
  const goToAbs = useCallback(
    (absIdx: number) => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      const normalized = ((absIdx % total) + total) % total;
      // Optimistically update dot
      setActiveIdx(normalized);
      currentAbsIdx.current = absIdx;

      animate(x, -(absIdx * CARD_STEP), {
        type: "spring",
        stiffness: 260,
        damping: 30,
        mass: 0.85,
        onComplete: () => {
          // Teleport to equivalent middle-copy position (no visible jump)
          const newAbs = START_ABS + normalized;
          currentAbsIdx.current = newAbs;
          x.set(-(newAbs * CARD_STEP));
          isAnimating.current = false;
        },
      });
    },
    [x, total, START_ABS]
  );

  const next = useCallback(() => {
    goToAbs(currentAbsIdx.current + 1);
  }, [goToAbs]);

  const prev = useCallback(() => {
    goToAbs(currentAbsIdx.current - 1);
  }, [goToAbs]);

  // Dots always advance forward (wrap around via +total if behind)
  const goToDot = useCallback(
    (i: number) => {
      const cur = ((currentAbsIdx.current % total) + total) % total;
      const stepsForward = i >= cur ? i - cur : total - cur + i;
      if (stepsForward === 0) return;
      goToAbs(currentAbsIdx.current + stepsForward);
    },
    [goToAbs, total]
  );

  // ─── Autoplay ─────────────────────────────────────────────────────────────
  const scheduleAutoplay = useCallback(() => {
    if (autoplayTimer.current) clearTimeout(autoplayTimer.current);
    autoplayTimer.current = setTimeout(() => {
      if (!isPaused.current && !isDragging.current) next();
      scheduleAutoplay();
    }, AUTOPLAY_INTERVAL);
  }, [next]);

  useEffect(() => {
    scheduleAutoplay();
    return () => {
      if (autoplayTimer.current) clearTimeout(autoplayTimer.current);
    };
  }, [scheduleAutoplay]);

  // ─── Drag ─────────────────────────────────────────────────────────────────
  // Track active card live during drag
  useEffect(() => {
    const unsubscribe = x.on("change", (val) => {
      if (!isDragging.current) return;
      const absIdx = Math.round(-val / CARD_STEP);
      const normalized = ((absIdx % total) + total) % total;
      setActiveIdx(normalized);
      currentAbsIdx.current = absIdx;
    });
    return unsubscribe;
  }, [x, total]);

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number } }) => {
      isDragging.current = false;
      const threshold = CARD_STEP * 0.25;
      if (info.offset.x < -threshold) {
        next();
      } else if (info.offset.x > threshold) {
        prev();
      } else {
        // Snap to whichever card is currently centered
        goToAbs(currentAbsIdx.current);
      }
    },
    [next, prev, goToAbs]
  );

  return (
    <section id="certifications" className="py-36 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />

      <div ref={sectionRef} className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="slabel mb-4">Credentials</div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
            Certified &amp;
            <br />
            <span className="gt">validated.</span>
          </h2>
          <div className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 mt-5" />
        </motion.div>
      </div>

      {/* ── Carousel ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative"
      >
        {/* Left edge fade */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 md:w-56 z-10"
          style={{
            background:
              "linear-gradient(to right, var(--bg, #0a0a0f) 0%, transparent 100%)",
          }}
        />
        {/* Right edge fade */}
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 md:w-56 z-10"
          style={{
            background:
              "linear-gradient(to left, var(--bg, #0a0a0f) 0%, transparent 100%)",
          }}
        />

        {/* Track */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            style={{
              x,
              gap: CARD_GAP,
              paddingLeft: "calc(50vw - 170px)",
              paddingRight: "calc(50vw - 170px)",
              height: 520,
              cursor: "grab",
            }}
            drag="x"
            dragConstraints={{ left: -Infinity, right: Infinity }}
            dragElastic={0.06}
            onDragStart={() => {
              isDragging.current = true;
            }}
            onDragEnd={handleDragEnd}
            whileDrag={{ cursor: "grabbing" }}
          >
            {items.map((c, i) => {
              const isActive = i % total === activeIdx;
              return (
                <motion.div
                  key={`${c.id}-${i}`}
                  animate={{
                    scale: isActive ? 0.98 : 0.92,
                    opacity: isActive ? 1 : 0.45,
                    y: isActive ? 0 : 14,
                  }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full"
                >
                  <CertCard
                    c={c}
                    onMouseEnter={() => {
                      isPaused.current = true;
                    }}
                    onMouseLeave={() => {
                      isPaused.current = false;
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Controls */}
        <div className="wrap mt-10 flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {certifications.map((_, i) => (
              <button
                key={i}
                onClick={() => goToDot(i)}
                className="relative h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === activeIdx ? 28 : 8,
                  background:
                    i === activeIdx
                      ? "linear-gradient(90deg, #7c3aed, #06b6d4)"
                      : "rgba(255,255,255,0.12)",
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              data-hover
              className="w-11 h-11 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] hover:border-violet-500/25 flex items-center justify-center text-white/40 hover:text-white transition-all duration-300"
              aria-label="Previous"
            >
              <RiArrowLeftSLine size={20} />
            </button>
            <button
              onClick={next}
              data-hover
              className="w-11 h-11 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] hover:border-violet-500/25 flex items-center justify-center text-white/40 hover:text-white transition-all duration-300"
              aria-label="Next"
            >
              <RiArrowRightSLine size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
