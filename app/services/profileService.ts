import type { Profile } from "@/app/lib/types";

const profileData: Profile = {
  name: "Tangkas Risdianto",
  degree: "S.Kom",
  title: "Fullstack Web & Mobile Developer",
  specialization: "Web · Mobile · API",
  subtitle:
    "Crafting end-to-end digital products — from pixel-perfect UIs to bulletproof backends.",
  bio: "Computer Science graduate from Universitas Atma Jaya Yogyakarta. I build complete digital products: responsive web apps, cross-platform mobile apps, and scalable APIs that tie them all together.",
  bioExtended:
    "Currently at AIS Technology Asia since Oct 2024, I work across the full stack — React/Next.js on the frontend, Laravel/Node on the backend, Flutter & React Native for mobile, and relational/NoSQL databases for data. I believe great software is both technically solid and beautifully crafted.",
  location: "Jakarta, Indonesia",
  available: true,
  avatar: "/avatar.png",
  email: "tr.codes.dev@gmail.com",
  whatsapp: "082135397406",
  instagram: "tr.codes",
  github: "tangkasR",
  linkedin: "tangkas-risdianto",
  education: {
    school: "Universitas Atma Jaya Yogyakarta",
    major: "Informatics Engineering",
    degree: "Bachelor of Computer Science (S.Kom)",
    year: "2020 – 2024",
  },
  experience: [
    {
      company: "AIS Technology Asia",
      role: "Fullstack Web & Mobile Developer",
      period: "Oct 2024 – Present",
      current: true,
      description:
        "Building end-to-end web and mobile applications using Next.js, Laravel, Flutter, and React Native.",
    },
  ],
  skills: [
    {
      name: "Next.js",
      icon: "SiNextdotjs",
      color: "#ffffff",
      category: "frontend",
    },
    { name: "React", icon: "SiReact", color: "#61DAFB", category: "frontend" },
    {
      name: "JavaScript",
      icon: "SiJavascript",
      color: "#F7DF1E",
      category: "frontend",
    },
    {
      name: "TypeScript",
      icon: "SiTypescript",
      color: "#3178C6",
      category: "frontend",
    },
    {
      name: "Tailwind",
      icon: "SiTailwindcss",
      color: "#38BDF8",
      category: "frontend",
    },
    { name: "CSS", icon: "SiCss3", color: "#264DE4", category: "frontend" },
    {
      name: "Next.js",
      icon: "SiNextdotjs",
      color: "#ffffff",
      category: "backend",
    },
    {
      name: "Laravel",
      icon: "SiLaravel",
      color: "#FF2D20",
      category: "backend",
    },
    { name: "PHP", icon: "SiPhp", color: "#8993BE", category: "backend" },
    { name: "MySQL", icon: "SiMysql", color: "#4479A1", category: "database" },
    {
      name: "PostgreSQL",
      icon: "SiPostgresql",
      color: "#4169E1",
      category: "database",
    },
    {
      name: "MongoDB",
      icon: "SiMongodb",
      color: "#47A248",
      category: "database",
    },
    {
      name: "Flutter",
      icon: "SiFlutter",
      color: "#54C5F8",
      category: "mobile",
    },
    {
      name: "React Native",
      icon: "SiReact",
      color: "#61DAFB",
      category: "mobile",
    },
    { name: "Git", icon: "SiGit", color: "#F05032", category: "tools" },
  ],
};

export async function getProfile(): Promise<Profile> {
  return profileData;
}
