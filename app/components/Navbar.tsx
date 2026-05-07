'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenuLine, RiCloseLine, RiArrowRightUpLine } from 'react-icons/ri';
import Link from 'next/link';

const links = [
  { href: '/#about',          label: 'About'    },
  { href: '/#projects',       label: 'Projects' },
  { href: '/#certifications', label: 'Certs'    },
  { href: '/blog',            label: 'Blog'     },
  { href: '/#contact',        label: 'Contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [time, setTime]         = useState('');

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { hour12: false }));
    tick(); const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 bg-[rgba(6,6,15,0.88)] backdrop-blur-2xl border-b border-white/[0.035]' : 'py-5'}`}
      >
        <div className="wrap flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5" data-hover>
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-xl bg-violet-500/20 border border-violet-500/30 a-spin" style={{ animationDuration: '8s' }} />
              <div className="absolute inset-1 rounded-lg bg-[#06060f] flex items-center justify-center">
                <span className="mono text-violet-300 text-xs font-bold">TR</span>
              </div>
            </div>
            <div>
              <div className="text-white text-sm font-bold tracking-tight">tr.codes</div>
              <div className="mono text-[9px] text-white/25 -mt-0.5">dev</div>
            </div>
          </Link>

          {/* Clock */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.02]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse-ring 2s cubic-bezier(0,0,.2,1) infinite' }} />
            <span className="mono text-[11px] text-white/30 tabular-nums">{time}</span>
            <span className="mono text-[9px] text-white/15 ml-0.5">WIB</span>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center">
            {links.map((l) => (
              <Link key={l.href} href={l.href} data-hover
                className="px-4 py-2 text-sm text-white/35 hover:text-white transition-all duration-300 relative group"
              >
                {l.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-violet-400 group-hover:w-4 transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/hire-me" data-hover className="btn btn-v text-sm px-4 py-2">
              Hire Me <RiArrowRightUpLine />
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} data-hover className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white">
            {open ? <RiCloseLine size={18} /> : <RiMenuLine size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 bg-[#06060f]/97 backdrop-blur-3xl flex flex-col items-start justify-center px-10"
          >
            {links.map((l, i) => (
              <motion.div key={l.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.1 }}
              >
                <Link href={l.href} onClick={() => setOpen(false)}
                  className="block py-4 text-4xl font-bold text-white/30 hover:text-white transition-colors border-b border-white/[0.03] w-64">
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
