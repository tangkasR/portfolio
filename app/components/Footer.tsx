import Link from "next/link";
import { RiGithubLine, RiInstagramLine, RiMailLine } from "react-icons/ri";

const MARQUEE_TEXT = [
  "Next.js",
  "·",
  "Laravel",
  "·",
  "Flutter",
  "·",
  "React Native",
  "·",
  "TypeScript",
  "·",
  "PHP",
  "·",
  "MySQL",
  "·",
  "PostgreSQL",
  "·",
  "MongoDB",
  "·",
  "Tailwind CSS",
  "·",
];

export default function Footer() {
  const text = [...MARQUEE_TEXT, ...MARQUEE_TEXT];
  return (
    <footer className="border-t border-white/[0.04] pt-10 pb-8 overflow-hidden">
      {/* Marquee */}
      <div className="overflow-hidden mb-10 opacity-[0.12]">
        <div className="marquee-inner whitespace-nowrap">
          {text.map((t, i) => (
            <span key={i} className="mono text-sm text-white/60 mx-4">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap flex flex-col md:flex-row items-center justify-between gap-5">
        <div>
          <p className="font-bold text-white/50 tracking-tight">
            Tangkas Risdianto{" "}
            <span className="text-white/30 font-normal">S.Kom</span>
          </p>
          <p className="mono text-[11px] text-white/20 mt-0.5">
            Fullstack Web &amp; Mobile Developer
          </p>
        </div>

        <div className="flex items-center gap-4">
          {[
            {
              icon: <RiInstagramLine size={16} />,
              href: "https://instagram.com/tr.codes",
            },
            {
              icon: <RiGithubLine size={16} />,
              href: "https://github.com/tangkasR",
            },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white/25 hover:text-white hover:border-violet-500/25 transition-all"
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p className="mono text-[11px] text-white/15">
          &copy; {new Date().getFullYear()} tr.codes
        </p>
      </div>
    </footer>
  );
}
