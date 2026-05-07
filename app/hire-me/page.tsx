"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";
import CustomCursor from "@/app/components/CustomCursor";
import {
  RiArrowLeftLine,
  RiSendPlane2Line,
  RiCheckLine,
  RiMailLine,
  RiWhatsappLine,
  RiInstagramLine,
  RiArrowRightLine,
  RiLoader4Line,
  RiGlobalLine,
  RiSmartphoneLine,
  RiCodeSSlashLine,
  RiHeartLine,
  RiShoppingBag2Line,
  RiHospitalLine,
  RiBookLine,
  RiBuilding2Line,
  RiBriefcaseLine,
  RiGamepadLine,
  RiLeafLine,
  RiMoreLine,
} from "react-icons/ri";

// ── Types ──────────────────────────────────────────────────────────────────
interface FormState {
  name: string;
  category: string;
  customCategory: string;
  platform: string[];
  description: string;
  budget: string;
  email: string;
  whatsapp: string;
  instagram: string;
}

type Step = 1 | 2 | 3 | 4;
type SubmitStatus = "idle" | "loading" | "success" | "error";

// ── Data ───────────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: "education",
    label: "Education",
    icon: <RiBookLine />,
    color: "#6366f1",
  },
  {
    id: "health",
    label: "Health & Medical",
    icon: <RiHospitalLine />,
    color: "#10b981",
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    icon: <RiShoppingBag2Line />,
    color: "#f59e0b",
  },
  {
    id: "business",
    label: "Business / SaaS",
    icon: <RiBriefcaseLine />,
    color: "#8b5cf6",
  },
  {
    id: "finance",
    label: "Finance",
    icon: <RiBuilding2Line />,
    color: "#22d3ee",
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    icon: <RiHeartLine />,
    color: "#f43f5e",
  },
  {
    id: "game",
    label: "Game / Entertainment",
    icon: <RiGamepadLine />,
    color: "#fbbf24",
  },
  {
    id: "environment",
    label: "Environment",
    icon: <RiLeafLine />,
    color: "#34d399",
  },
  { id: "other", label: "Other", icon: <RiMoreLine />, color: "#a78bfa" },
];

const PLATFORMS = [
  { id: "web", label: "Web App", icon: <RiGlobalLine />, color: "#6366f1" },
  {
    id: "mobile-android",
    label: "Android",
    icon: <RiSmartphoneLine />,
    color: "#10b981",
  },
  {
    id: "mobile-ios",
    label: "iOS",
    icon: <RiSmartphoneLine />,
    color: "#818cf8",
  },
  {
    id: "fullstack",
    label: "Web + Mobile",
    icon: <RiCodeSSlashLine />,
    color: "#22d3ee",
  },
];

const BUDGETS = [
  { id: "< 5jt", label: "< Rp 5 juta", sub: "Landing page / simple" },
  { id: "5–20jt", label: "Rp 5–20 juta", sub: "Small web/mobile app" },
  { id: "20–50jt", label: "Rp 20–50 juta", sub: "Medium complexity" },
  { id: "50jt+", label: "Rp 50 juta+", sub: "Full product / SaaS" },
  { id: "discuss", label: "Let's discuss", sub: "I'll explain my needs" },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const ease = [0.23, 1, 0.32, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35 } },
});

// ── Particle background ────────────────────────────────────────────────────
function Particles() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const resize = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    const N = 60;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.4,
      a: Math.random(),
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.a * 0.4})`;
        ctx.fill();
      });
      // connect close particles
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x,
            dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${0.08 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas ref={canvas} className="absolute inset-0 pointer-events-none" />
  );
}

// ── Step indicator ─────────────────────────────────────────────────────────
function StepBar({ step, total = 4 }: { step: Step; total?: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.div
            animate={{
              width: i + 1 === step ? 32 : 10,
              opacity: i + 1 <= step ? 1 : 0.25,
            }}
            transition={{ duration: 0.4, ease }}
            className="h-1.5 rounded-full"
            style={{
              background:
                i + 1 <= step
                  ? "linear-gradient(90deg,#8b5cf6,#22d3ee)"
                  : "rgba(255,255,255,0.1)",
            }}
          />
        </div>
      ))}
      <span className="mono text-[11px] text-white/30 ml-1">
        {step}/{total}
      </span>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function HireMePage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>({
    name: "",
    category: "",
    customCategory: "",
    platform: [],
    description: "",
    budget: "",
    email: "",
    whatsapp: "",
    instagram: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const set = (k: keyof FormState, v: string | string[]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const togglePlatform = (id: string) =>
    set(
      "platform",
      form.platform.includes(id)
        ? form.platform.filter((p) => p !== id)
        : [...form.platform, id]
    );

  // ── Validation ──
  const validate = (s: Step): boolean => {
    const e: typeof errors = {};
    if (s === 1) {
      if (!form.name.trim()) e.name = "Please enter your name";
      if (!form.category) e.category = "Please select a category";
      if (form.category === "other" && !form.customCategory.trim())
        e.customCategory = "Please describe your category";
    }
    if (s === 2) {
      if (!form.platform.length)
        e.platform = "Please select at least one platform";
    }
    if (s === 3) {
      if (!form.description.trim() || form.description.trim().length < 20)
        e.description = "Please describe your project (min 20 characters)";
    }
    if (s === 4) {
      if (!form.email.trim() && !form.whatsapp.trim())
        e.email = "Please provide at least one contact method";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step) && step < 4) setStep((s) => (s + 1) as Step);
  };
  const back = () => {
    if (step > 1) setStep((s) => (s - 1) as Step);
    setErrors({});
  };

  const submit = async () => {
    if (!validate(4)) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.ok) setStatus("success");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  // ── Success screen ──────────────────────────────────────────────────────
  if (status === "success") {
    return <SuccessScreen form={form} />;
  }

  const categoryLabel =
    CATEGORIES.find((c) => c.id === form.category)?.label ?? "";

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{ background: "#06060f" }}
    >
      <Particles />
      <CustomCursor />

      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-600/8 blur-[120px] pointer-events-none a-morph" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-cyan-500/6 blur-[100px] pointer-events-none" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-2xl mx-auto w-full">
        <Link
          href="/"
          className="flex items-center gap-2 text-white/30 hover:text-white transition-colors text-sm mono"
        >
          <RiArrowLeftLine size={14} /> Back to portfolio
        </Link>
        <StepBar step={step} />
      </header>

      {/* Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            {/* ── STEP 1: Identity + Category ── */}
            {step === 1 && (
              <motion.div key="step1" {...fadeUp()}>
                <div className="mb-8">
                  <p className="mono text-[11px] text-violet-400/60 uppercase tracking-widest mb-3">
                    Step 1 — About You &amp; Your Project
                  </p>
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    Let&apos;s get to know
                    <br />
                    your idea.
                  </h1>
                  <p className="text-white/35">
                    What kind of app do you want to build?
                  </p>
                </div>

                {/* Name */}
                <div className="mb-6">
                  <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="e.g. Budi Santoso"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.05] transition-all"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1.5 mono">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-3">
                    App Category *
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {CATEGORIES.map((cat, i) => (
                      <motion.button
                        key={cat.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          transition: { delay: i * 0.04 },
                        }}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          set("category", cat.id);
                          if (cat.id !== "other") set("customCategory", "");
                        }}
                        className="relative flex flex-col items-center gap-2 p-3.5 rounded-2xl border transition-all duration-300 text-center"
                        style={{
                          borderColor:
                            form.category === cat.id
                              ? cat.color + "60"
                              : "rgba(255,255,255,0.05)",
                          background:
                            form.category === cat.id
                              ? cat.color + "12"
                              : "rgba(14,14,31,0.7)",
                          boxShadow:
                            form.category === cat.id
                              ? `0 0 20px ${cat.color}20`
                              : "none",
                        }}
                      >
                        {form.category === cat.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-2 right-2"
                          >
                            <RiCheckLine
                              size={10}
                              style={{ color: cat.color }}
                            />
                          </motion.div>
                        )}
                        <span
                          style={{
                            color:
                              form.category === cat.id
                                ? cat.color
                                : "rgba(255,255,255,0.35)",
                            fontSize: "1.2rem",
                          }}
                        >
                          {cat.icon}
                        </span>
                        <span
                          className="text-[11px] leading-tight"
                          style={{
                            color:
                              form.category === cat.id
                                ? "rgba(255,255,255,0.85)"
                                : "rgba(255,255,255,0.35)",
                          }}
                        >
                          {cat.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                  {errors.category && (
                    <p className="text-red-400 text-xs mt-2 mono">
                      {errors.category}
                    </p>
                  )}
                </div>

                {/* Custom category */}
                <AnimatePresence>
                  {form.category === "other" && (
                    <motion.div {...fadeUp()} className="mb-6">
                      <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-2">
                        Describe Your Category *
                      </label>
                      <input
                        type="text"
                        value={form.customCategory}
                        onChange={(e) => set("customCategory", e.target.value)}
                        placeholder="e.g. Logistics management system"
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 transition-all"
                      />
                      {errors.customCategory && (
                        <p className="text-red-400 text-xs mt-1.5 mono">
                          {errors.customCategory}
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <StepButton onClick={next} label="Continue" />
              </motion.div>
            )}

            {/* ── STEP 2: Platform + Budget ── */}
            {step === 2 && (
              <motion.div key="step2" {...fadeUp()}>
                <div className="mb-8">
                  <p className="mono text-[11px] text-violet-400/60 uppercase tracking-widest mb-3">
                    Step 2 — Platform &amp; Budget
                  </p>
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    Where should
                    <br />
                    it run?
                  </h1>
                  <p className="text-white/35">
                    You can select multiple platforms.
                  </p>
                </div>

                {/* Platforms */}
                <div className="mb-7">
                  <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-3">
                    Target Platform *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {PLATFORMS.map((pl, i) => (
                      <motion.button
                        key={pl.id}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          transition: { delay: i * 0.06 },
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => togglePlatform(pl.id)}
                        className="flex items-center gap-3 p-4 rounded-2xl border transition-all duration-300"
                        style={{
                          borderColor: form.platform.includes(pl.id)
                            ? pl.color + "55"
                            : "rgba(255,255,255,0.05)",
                          background: form.platform.includes(pl.id)
                            ? pl.color + "10"
                            : "rgba(14,14,31,0.7)",
                          boxShadow: form.platform.includes(pl.id)
                            ? `0 0 20px ${pl.color}18`
                            : "none",
                        }}
                      >
                        <span
                          style={{
                            color: form.platform.includes(pl.id)
                              ? pl.color
                              : "rgba(255,255,255,0.3)",
                            fontSize: "1.2rem",
                          }}
                        >
                          {pl.icon}
                        </span>
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: form.platform.includes(pl.id)
                              ? "#fff"
                              : "rgba(255,255,255,0.4)",
                          }}
                        >
                          {pl.label}
                        </span>
                        {form.platform.includes(pl.id) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto"
                          >
                            <RiCheckLine
                              size={14}
                              style={{ color: pl.color }}
                            />
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                  {errors.platform && (
                    <p className="text-red-400 text-xs mt-2 mono">
                      {errors.platform}
                    </p>
                  )}
                </div>

                {/* Budget */}
                <div className="mb-7">
                  <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-3">
                    Budget Range{" "}
                    <span className="text-white/15">(optional)</span>
                  </label>
                  <div className="space-y-2">
                    {BUDGETS.map((b, i) => (
                      <motion.button
                        key={b.id}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          transition: { delay: i * 0.05 },
                        }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() =>
                          set("budget", form.budget === b.id ? "" : b.id)
                        }
                        className="w-full flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left"
                        style={{
                          borderColor:
                            form.budget === b.id
                              ? "rgba(139,92,246,0.45)"
                              : "rgba(255,255,255,0.05)",
                          background:
                            form.budget === b.id
                              ? "rgba(139,92,246,0.1)"
                              : "rgba(14,14,31,0.7)",
                        }}
                      >
                        <div>
                          <div
                            className="text-sm font-medium"
                            style={{
                              color:
                                form.budget === b.id
                                  ? "#fff"
                                  : "rgba(255,255,255,0.5)",
                            }}
                          >
                            {b.label}
                          </div>
                          <div
                            className="mono text-[10px]"
                            style={{
                              color:
                                form.budget === b.id
                                  ? "rgba(139,92,246,0.8)"
                                  : "rgba(255,255,255,0.2)",
                            }}
                          >
                            {b.sub}
                          </div>
                        </div>
                        {form.budget === b.id && (
                          <RiCheckLine
                            size={16}
                            className="text-violet-400 flex-shrink-0"
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <BackButton onClick={back} />
                  <StepButton onClick={next} label="Continue" flex />
                </div>
              </motion.div>
            )}

            {/* ── STEP 3: Description ── */}
            {step === 3 && (
              <motion.div key="step3" {...fadeUp()}>
                <div className="mb-8">
                  <p className="mono text-[11px] text-violet-400/60 uppercase tracking-widest mb-3">
                    Step 3 — Project Brief
                  </p>
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    Describe your
                    <br />
                    dream app.
                  </h1>
                  <p className="text-white/35">
                    The more detail, the better I can help you.
                  </p>
                </div>

                {/* Summary so far */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {form.category && (
                    <span className="tag">
                      {form.category === "other"
                        ? form.customCategory
                        : categoryLabel}
                    </span>
                  )}
                  {form.platform.map((p) => (
                    <span key={p} className="tag">
                      {PLATFORMS.find((pl) => pl.id === p)?.label}
                    </span>
                  ))}
                  {form.budget && (
                    <span className="tag">
                      {BUDGETS.find((b) => b.id === form.budget)?.label}
                    </span>
                  )}
                </div>

                <div className="mb-5">
                  <label className="mono text-[11px] text-white/40 uppercase tracking-widest block mb-2">
                    Project Description *
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    rows={8}
                    placeholder={`Tell me about your project...\n\nFor example:\n• What is the main purpose of the app?\n• Who are the target users?\n• What key features do you need?\n• Any existing reference apps?\n• Deadline or timeline requirements?`}
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/15 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.04] transition-all resize-none leading-relaxed text-sm"
                  />
                  <div className="flex items-center justify-between mt-1.5">
                    {errors.description ? (
                      <p className="text-red-400 text-xs mono">
                        {errors.description}
                      </p>
                    ) : (
                      <span className="text-white/15 text-xs mono">
                        Min 20 characters
                      </span>
                    )}
                    <span className="text-white/20 text-xs mono">
                      {form.description.length} chars
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <BackButton onClick={back} />
                  <StepButton onClick={next} label="Continue" flex />
                </div>
              </motion.div>
            )}

            {/* ── STEP 4: Contact ── */}
            {step === 4 && (
              <motion.div key="step4" {...fadeUp()}>
                <div className="mb-8">
                  <p className="mono text-[11px] text-violet-400/60 uppercase tracking-widest mb-3">
                    Step 4 — Contact Info
                  </p>
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    How can I<br />
                    reach you?
                  </h1>
                  <p className="text-white/35">
                    At least one contact method is required.
                  </p>
                </div>

                {/* Contacts */}
                <div className="space-y-4 mb-6">
                  {[
                    {
                      key: "email" as const,
                      icon: <RiMailLine size={16} />,
                      label: "Email Address",
                      placeholder: "your@email.com",
                      type: "email",
                      color: "#8b5cf6",
                    },
                    {
                      key: "whatsapp" as const,
                      icon: <RiWhatsappLine size={16} />,
                      label: "WhatsApp Number",
                      placeholder: "08XXXXXXXXXX",
                      type: "tel",
                      color: "#10b981",
                    },
                    {
                      key: "instagram" as const,
                      icon: <RiInstagramLine size={16} />,
                      label: "Instagram Username",
                      placeholder: "username (without @)",
                      type: "text",
                      color: "#f43f5e",
                    },
                  ].map((f, i) => (
                    <motion.div
                      key={f.key}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: i * 0.08 },
                      }}
                    >
                      <label className="mono text-[11px] text-white/35 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                        <span style={{ color: f.color }}>{f.icon}</span>{" "}
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        value={form[f.key]}
                        onChange={(e) => set(f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/15 focus:outline-none transition-all text-sm"
                        style={
                          { "--tw-ring-color": f.color } as React.CSSProperties
                        }
                        onFocus={(e) =>
                          (e.target.style.borderColor = f.color + "50")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "rgba(255,255,255,0.08)")
                        }
                      />
                    </motion.div>
                  ))}
                  {errors.email && (
                    <p className="text-red-400 text-xs mono mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Summary card */}
                <div className="card rounded-2xl p-4 mb-6 border-violet-500/10">
                  <p className="mono text-[10px] text-white/25 mb-3 uppercase tracking-widest">
                    Summary
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/35">Name</span>
                      <span className="text-white/70">{form.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/35">Category</span>
                      <span className="text-white/70">
                        {form.category === "other"
                          ? form.customCategory
                          : categoryLabel}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/35">Platform</span>
                      <span className="text-white/70">
                        {form.platform
                          .map(
                            (p) => PLATFORMS.find((pl) => pl.id === p)?.label
                          )
                          .join(", ")}
                      </span>
                    </div>
                    {form.budget && (
                      <div className="flex justify-between">
                        <span className="text-white/35">Budget</span>
                        <span className="text-white/70">
                          {BUDGETS.find((b) => b.id === form.budget)?.label}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <BackButton onClick={back} />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={submit}
                    disabled={status === "loading"}
                    className="flex-1 btn btn-v justify-center py-3.5 text-base font-bold disabled:opacity-60"
                    style={{ boxShadow: "0 0 40px rgba(139,92,246,0.35)" }}
                  >
                    {status === "loading" ? (
                      <>
                        <RiLoader4Line className="animate-spin" size={18} />{" "}
                        Sending...
                      </>
                    ) : (
                      <>
                        <RiSendPlane2Line size={18} /> Send Inquiry
                      </>
                    )}
                  </motion.button>
                </div>

                {status === "error" && (
                  <motion.p
                    {...fadeUp()}
                    className="text-red-400 text-sm text-center mt-3 mono"
                  >
                    Something went wrong. Please try again or contact me
                    directly.
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// ── Sub components ─────────────────────────────────────────────────────────
function StepButton({
  onClick,
  label,
  flex,
}: {
  onClick: () => void;
  label: string;
  flex?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`btn btn-v py-3 ${
        flex ? "flex-1 justify-center" : "w-full justify-center"
      }`}
    >
      {label} <RiArrowRightLine />
    </motion.button>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="btn btn-o py-3 px-5"
    >
      <RiArrowLeftLine />
    </motion.button>
  );
}

// ── Success Screen ─────────────────────────────────────────────────────────
function SuccessScreen({ form }: { form: FormState }) {
  const ref = useRef(null);
  const show = useInView(ref, { once: true });

  const CONFETTI_COLORS = [
    "#8b5cf6",
    "#22d3ee",
    "#10b981",
    "#f59e0b",
    "#f43f5e",
    "#a78bfa",
  ];
  const confettiPieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 1.2,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: Math.random() * 8 + 4,
    rotate: Math.random() * 360,
  }));

  return (
    <div
      ref={ref}
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4"
      style={{ background: "#06060f" }}
    >
      <Particles />
      <CustomCursor />

      {/* Confetti */}
      {show &&
        confettiPieces.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              y: -20,
              x: `${p.x}vw`,
              opacity: 1,
              rotate: p.rotate,
              scale: 0,
            }}
            animate={{
              y: "110vh",
              opacity: [1, 1, 0],
              rotate: p.rotate + 720,
              scale: [0, 1, 1],
            }}
            transition={{
              duration: 3.5 + Math.random() * 2,
              delay: p.delay,
              ease: "easeIn",
            }}
            className="fixed top-0 pointer-events-none z-50 rounded-sm"
            style={{ width: p.size, height: p.size * 0.6, background: p.color }}
          />
        ))}

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/12 blur-[150px] pointer-events-none a-morph" />

      <div className="relative z-10 text-center max-w-lg">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.3,
          }}
          className="mx-auto mb-8 relative w-24 h-24"
        >
          {/* Pulse rings */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{
                duration: 2,
                delay: 0.5 + i * 0.4,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute inset-0 rounded-full border border-violet-500/30"
            />
          ))}
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(34,211,238,0.15))",
              border: "1px solid rgba(139,92,246,0.3)",
            }}
          >
            <motion.div initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}>
              <RiCheckLine size={40} className="text-violet-300" />
            </motion.div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Thank you,
            <br />
            <span
              style={{
                background: "linear-gradient(135deg,#a78bfa,#c4b5fd,#22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {form.name || "there"}!
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/50 text-lg leading-relaxed mb-3">
            Your project brief has been sent to{" "}
            <span className="text-violet-300 font-medium">
              Tangkas Risdianto
            </span>
            .
          </p>
          <p className="text-white/35 leading-relaxed mb-8">
            I&apos;ll review your inquiry and get back to you within{" "}
            <span className="text-cyan-300">24 hours</span> to discuss the
            details and next steps for building your app.
          </p>

          {/* Summary pill */}
          <div className="inline-flex flex-wrap justify-center gap-2 mb-10">
            <span className="tag">
              {form.category === "other"
                ? form.customCategory
                : CATEGORIES.find((c) => c.id === form.category)?.label ?? ""}
            </span>
            {form.platform.map((p) => (
              <span key={p} className="tag">
                {PLATFORMS.find((pl) => pl.id === p)?.label}
              </span>
            ))}
          </div>

          {/* Contact reminder */}
          <div className="card rounded-2xl p-5 mb-8 text-left border-violet-500/10">
            <p className="mono text-[10px] text-white/25 mb-3 uppercase tracking-widest">
              While you wait
            </p>
            <p className="text-white/40 text-sm leading-relaxed">
              If you have any questions in the meantime, feel free to reach out
              directly through the{" "}
              <Link
                href="/#contact"
                className="text-violet-300 hover:text-violet-200 transition-colors"
              >
                contact section
              </Link>
              .
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn btn-v justify-center">
              Back to Portfolio <RiArrowRightLine />
            </Link>
            <Link href="/#contact" className="btn btn-o justify-center">
              Contact Directly
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// missing import for PLATFORMS in SuccessScreen — re-export from module level (already defined above, accessible)
