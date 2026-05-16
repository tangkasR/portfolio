import type { Project } from "@/app/lib/types";

const projectsData: Project[] = [
  {
    id: 1,
    slug: "mypocket",
    name: "MyPocket",
    tagline: "Personal Finance Management Platform",
    description:
      "A modern web app for recording and managing personal finances. Clean UX, real-time insights, budget tracking across all your accounts.",
    longDescription: `MyPocket is a comprehensive personal finance platform that makes money management effortless and insightful.

Built as a full-stack web application with Next.js on the frontend and a robust API backend, MyPocket lets users track every rupiah — income, expenses, savings — in one beautifully designed dashboard.

Key features:
• Real-time financial tracking with smart categories
• Budget management and spending alerts
• Beautiful analytics charts and monthly reports
• Multi-account management
• Secure authentication and data encryption
• Fully responsive — desktop and mobile`,
    url: "https://mypocket.trcodes.id",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    featured: true,
    previewImage: "/mypocket-preview.png",
    mockupType: "desktop",
    color: "#6366f1",
    year: "2024",
  },
  //   {
  //     id: 2,
  //     slug: 'undangan-ais-tangkas',
  //     name: 'Undangan Nikah',
  //     tagline: 'Digital Wedding Invitation',
  //     description: 'An elegant digital wedding invitation with RSVP, countdown timer, photo gallery, and background music.',
  //     longDescription: `A beautifully crafted digital wedding invitation bringing the warmth of Indonesian tradition into a stunning modern web experience.

  // Built with Next.js and deployed on Vercel, this invitation received hundreds of RSVPs and was shared widely across social media.

  // Key features:
  // • Romantic animated hero with couple's photos
  // • Live countdown to the wedding day
  // • RSVP system with guest management
  // • Interactive photo gallery
  // • Background music player
  // • Mobile-first responsive design`,
  //     url: 'https://undangan-ais-tangkas.vercel.app/',
  //     tags: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
  //     featured: true,
  //     previewImage: '/wedding-preview.png',
  //     mockupType: 'mobile',
  //     color: '#be123c',
  //     year: '2024',
  //   },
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
