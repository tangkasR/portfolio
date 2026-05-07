'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiGraduationCapLine, RiBriefcaseLine, RiMapPinLine, RiArrowRightLine } from 'react-icons/ri';
import {
  SiNextdotjs, SiJavascript, SiTypescript, SiReact, SiTailwindcss,
  SiLaravel, SiPhp, SiMysql, SiPostgresql, SiMongodb, SiFlutter, SiGit
} from 'react-icons/si';
import type { Profile } from '@/app/lib/types';

const ICON_MAP: Record<string, React.ReactNode> = {
  SiNextdotjs:  <SiNextdotjs />,
  SiJavascript: <SiJavascript />,
  SiTypescript: <SiTypescript />,
  SiReact:      <SiReact />,
  SiTailwindcss:<SiTailwindcss />,
  SiCss3:       <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.85rem' }}>CSS</span>,
  SiLaravel:    <SiLaravel />,
  SiPhp:        <SiPhp />,
  SiMysql:      <SiMysql />,
  SiPostgresql: <SiPostgresql />,
  SiMongodb:    <SiMongodb />,
  SiFlutter:    <SiFlutter />,
  SiGit:        <SiGit />,
};

const CAT_LABEL: Record<string, string> = {
  frontend: 'Frontend',
  backend:  'Backend',
  database: 'Database',
  mobile:   'Mobile',
  tools:    'Tools',
};

const CAT_COLOR: Record<string, string> = {
  frontend: '#a78bfa',
  backend:  '#f87171',
  database: '#34d399',
  mobile:   '#22d3ee',
  tools:    '#fbbf24',
};

interface Props { profile: Profile }

export default function About({ profile }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const up = (d = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: inView ? { opacity: 1, y: 0, transition: { duration: 0.75, delay: d, ease: [0.23, 1, 0.32, 1] as [number,number,number,number] } } : {},
  });

  const categories = ['frontend', 'backend', 'database', 'mobile', 'tools'] as const;

  return (
    <section id="about" className="py-36 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />

      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-violet-500/8 to-transparent pointer-events-none hidden lg:block" />

      <div ref={ref} className="wrap">

        {/* Header */}
        <motion.div {...up(0)} className="mb-20 max-w-2xl">
          <div className="slabel mb-4">About Me</div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
            I build for the<br /><span className="gt">full stack.</span>
          </h2>
          <div className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 mb-5" />
          <p className="text-white/45 text-lg leading-relaxed">{profile.bio}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT: bio + timeline */}
          <div className="space-y-5">
            <motion.p {...up(0.1)} className="text-white/40 leading-relaxed">{profile.bioExtended}</motion.p>

            {/* Timeline */}
            <div className="mt-6 space-y-3">
              {[
                { icon: <RiBriefcaseLine />, title: profile.experience[0].company, sub: `${profile.experience[0].role} · ${profile.experience[0].period}`, color: '#8b5cf6', current: true },
                { icon: <RiGraduationCapLine />, title: profile.education.school, sub: `${profile.education.major} · ${profile.education.year}`, color: '#22d3ee', current: false },
                { icon: <RiMapPinLine />, title: profile.location, sub: 'Open to remote & on-site opportunities', color: '#10b981', current: false },
              ].map((item, i) => (
                <motion.div key={i} {...up(0.12 + i * 0.08)}
                  className="card flex items-center gap-4 p-4 rounded-2xl group"
                  style={{ '--hover-color': `${item.color}15`, '--hover-border': `${item.color}30` } as React.CSSProperties}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}25`, color: item.color }}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm font-semibold">{item.title}</div>
                    <div className="text-white/30 text-xs mt-0.5">{item.sub}</div>
                  </div>
                  {item.current && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-green-500/20 bg-green-500/8">
                      <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                      <span className="mono text-[9px] text-green-300">Now</span>
                    </div>
                  )}
                  <RiArrowRightLine className="text-white/10 group-hover:text-violet-400/60 transition-colors flex-shrink-0" size={14} />
                </motion.div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { n: '1+', l: 'Years Exp' },
                { n: '2+', l: 'Projects' },
                { n: '14', l: 'Tech Skills' },
              ].map((s, i) => (
                <motion.div key={i} {...up(0.3 + i * 0.07)}
                  className="card rounded-2xl p-4 text-center border-violet-500/8"
                >
                  <div className="text-3xl font-bold gt mb-1">{s.n}</div>
                  <div className="mono text-[10px] text-white/25">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: tech stack by category */}
          <div className="space-y-6">
            {categories.map((cat, ci) => {
              const skills = profile.skills.filter(s => s.category === cat);
              if (!skills.length) return null;
              return (
                <motion.div key={cat} {...up(0.15 + ci * 0.08)}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: CAT_COLOR[cat] }} />
                    <span className="mono text-[11px] uppercase tracking-widest" style={{ color: CAT_COLOR[cat], opacity: 0.7 }}>
                      {CAT_LABEL[cat]}
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-white/[0.04] to-transparent" />
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {skills.map((s, si) => (
                      <motion.div key={s.name}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={inView ? { opacity: 1, scale: 1, transition: { delay: 0.2 + ci * 0.08 + si * 0.04 } } : {}}
                        whileHover={{ y: -5, scale: 1.1 }}
                        data-hover
                        className="skill-dot flex-col gap-1.5 w-[72px] h-[72px] rounded-2xl"
                        style={{
                          '--hover-color': `${s.color}15`,
                          '--hover-border': `${s.color}35`,
                          '--hover-shadow': `${s.color}25`,
                        } as React.CSSProperties}
                        title={s.name}
                      >
                        <span style={{ color: s.color, fontSize: '1.4rem', zIndex: 1 }}>
                          {ICON_MAP[s.icon] ?? '●'}
                        </span>
                        <span className="mono text-[8px] text-white/30 z-10 text-center leading-tight px-1">
                          {s.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
