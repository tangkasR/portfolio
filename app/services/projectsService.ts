import type { Project } from "@/app/lib/types";

const projectsData: Project[] = [
  {
    id: 1,
    slug: "mypocket",
    name: "MyPocket",
    tagline: "Personal Finance Management Platform",
    description:
      "A modern web app for recording and managing personal finances. Clean UX, real-time insights, budget tracking across all your accounts.",
    longDescription: `
MyPocket is a comprehensive personal finance platform that makes money management effortless and insightful.

Built as a full-stack web application with Next.js on the frontend and a robust API backend, MyPocket lets users track every rupiah — income, expenses, savings — in one beautifully designed dashboard.

Key features:
• Real-time financial tracking with smart categories
• Budget management and spending alerts
• Beautiful analytics charts and monthly reports
• Multi-account management
• Secure authentication and data encryption
• Fully responsive — desktop and mobile`,
    url: "https://mypocket.trcodes.id",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "MySQL",
      "Node.js",
      "VPS",
    ],
    featured: true,
    previewImage: "/mypocket-preview.png",
    mockupType: "desktop",
    color: "#6366f1",
    year: "2024",
  },
  {
    id: 2,
    slug: "undangan-ais-tangkas",
    name: "Undangan Nikah",
    tagline: "Digital Wedding Invitation",
    description:
      "An elegant digital wedding invitation with RSVP, countdown timer, photo gallery, and background music.",
    longDescription: `
A beautifully crafted digital wedding invitation bringing the warmth of Indonesian tradition into a stunning modern web experience.

Built with Next.js and deployed on Vercel, this invitation received hundreds of RSVPs and was shared widely across social media.

Key features:
• Romantic animated hero with couple's photos
• Live countdown to the wedding day
• RSVP system with guest management
• Interactive photo gallery
• Background music player
• Mobile-first responsive design`,
    url: "https://demo-wedding-invitation-ais-tangkas.vercel.app/",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Framer Motion",
      "Tailwind CSS",
      "Vercel",
    ],
    featured: true,
    previewImage: "/wedding-preview-1.png",
    mockupType: "mobile",
    color: "#6366f1",
    year: "2024",
  },
  {
    id: 3,
    slug: "3d-wedding-invitation-ais-tangkas",
    name: "3D Wedding Invitation",
    tagline: "Immersive Romantic Experience",
    description:
      "A modern 3D digital wedding invitation featuring cinematic animations, interactive visuals, smooth transitions, and elegant romantic aesthetics.",
    longDescription: `
An immersive wedding invitation experience designed with a modern 3D concept to create a more emotional and memorable digital celebration.

Built using Next.js and enhanced with advanced frontend animations, this project focuses on elegant storytelling, visual depth, and premium mobile interaction.

Key features:
• Interactive 3D-inspired user interface
• Smooth cinematic page transitions
• Romantic animated sections
• Elegant typography and modern layouts
• Background music integration
• Fully responsive mobile-first experience
• Optimized performance deployment on Vercel`,
    url: "https://demo-wedding-invitation-3d-ais-tangkas.vercel.app/",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    featured: true,
    previewImage: "/wedding-preview-2.png",
    mockupType: "mobile",
    color: "#6366f1",
    year: "2026",
  },
  {
    id: 4,
    slug: "wedding-photos-ais-tangkas",
    name: "Wedding Photos",
    tagline: "Shared Wedding Photo Gallery",
    description:
      "A fullstack wedding photo sharing platform where guests can upload, explore, and preserve memorable moments from Ais & Tangkas’ wedding celebration.",
    longDescription: `
A collaborative digital wedding gallery designed to collect and preserve wedding memories from every guest in one elegant online platform.

Built as a fullstack Next.js application with a MySQL database, this project focuses on performance, scalability, and seamless user experience across desktop and mobile devices.
  
The platform allows guests to upload photos directly during or after the wedding event, making it easier for the couple to gather authentic moments from different perspectives.

Key features:
• Guest photo upload system
• Real-time shared wedding gallery
• Fullstack Next.js architecture
• MySQL database integration
• Secure image management system
• Responsive mobile-first interface
• Optimized VPS deployment environment
• Elegant and modern UI experience`,
    url: "https://weddingphotos.trcodes.id/",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "MySQL",
      "Node.js",
      "VPS",
    ],
    featured: true,
    previewImage: "/weddingphotos-preview-1.png",
    mockupType: "mobile",
    color: "#6366f1",
    year: "2026",
  },
];

export async function getProjects(): Promise<Project[]> {
  return projectsData;
}
export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  return projectsData.find((p) => p.slug === slug);
}
export async function getFeaturedProjects(): Promise<Project[]> {
  return projectsData.filter((p) => p.featured);
}
