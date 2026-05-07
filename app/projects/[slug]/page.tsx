import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { RiArrowLeftLine, RiExternalLinkLine, RiGithubLine } from 'react-icons/ri';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import CustomCursor from '@/app/components/CustomCursor';
import { getProjects, getProjectBySlug } from '@/app/services/projectsService';
import type { Metadata } from 'next';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return { title: 'Not Found' };
  return { title: `${p.name} — Tangkas Risdianto`, description: p.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) notFound();
  return (
    <main>
      <div className="noise-layer" /><div className="scan-line" />
      <CustomCursor />
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="wrap">
          <Link href="/#projects" data-hover className="inline-flex items-center gap-1.5 text-white/25 hover:text-white text-sm mono mb-10 transition-colors">
            <RiArrowLeftLine size={13}/> Projects
          </Link>
          <div className="grid lg:grid-cols-2 gap-14 items-start mb-14">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="mono text-[11px] text-white/20">Case Study</span>
                <div className="flex-1 h-px bg-white/[0.04]" />
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/15 mono text-[10px] text-green-300"><span className="w-1 h-1 rounded-full bg-green-400"/>Live</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-3 leading-tight">{p.name}</h1>
              <p className="mono text-sm mb-5" style={{ color: p.color + 'aa' }}>{p.tagline}</p>
              <p className="text-white/40 leading-relaxed mb-6">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-7">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
              <div className="flex items-center gap-3">
                <a href={p.url} target="_blank" rel="noopener noreferrer" data-hover className="btn btn-v text-sm px-4 py-2.5">Visit <RiExternalLinkLine size={14}/></a>
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" data-hover className="btn btn-o text-sm px-4 py-2.5"><RiGithubLine size={14}/> GitHub</a>}
              </div>
            </div>
            <div className="space-y-3">
              {[['Year', p.year],['Type', p.mockupType === 'mobile' ? 'Mobile-first Web App' : 'Desktop Web App'],['Status','Live & Active']].map(([l,v]) => (
                <div key={l} className="card rounded-xl p-4 flex items-center justify-between">
                  <span className="mono text-[10px] text-white/20 uppercase tracking-wider">{l}</span>
                  <span className="text-white/60 text-sm">{v}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Preview */}
          <div className="card rounded-3xl overflow-hidden mb-14">
            {p.mockupType === 'mobile' ? (
              <div className="flex items-center justify-center py-14 bg-gradient-to-br from-white/[0.015] to-transparent">
                <div className="relative w-56 h-[440px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                  <Image src={p.previewImage} alt={p.name} fill className="object-cover object-top" />
                </div>
              </div>
            ) : (
              <div className="relative w-full h-80 lg:h-[500px]">
                <Image src={p.previewImage} alt={p.name} fill className="object-cover object-top" />
              </div>
            )}
          </div>
          {/* Details */}
          <div className="grid lg:grid-cols-[1fr_280px] gap-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">About This Project</h2>
              <div className="space-y-4">
                {p.longDescription.split('\n\n').map((para, i) => {
                  if (para.startsWith('Key ') || para.includes('\n•')) {
                    const lines = para.split('\n');
                    return (
                      <div key={i}>
                        <p className="text-white/60 font-medium mb-2 text-sm">{lines[0]}</p>
                        <ul className="space-y-1.5">
                          {lines.slice(1).map((l, j) => (
                            <li key={j} className="flex items-start gap-2 text-white/35 text-sm">
                              <span className="text-violet-500 mt-0.5 flex-shrink-0">›</span>{l.replace('• ','')}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  return <p key={i} className="text-white/40 leading-relaxed text-sm">{para}</p>;
                })}
              </div>
            </div>
            <aside className="space-y-4">
              <div className="card rounded-2xl p-5">
                <p className="mono text-[10px] text-white/20 mb-3 uppercase tracking-widest">Built With</p>
                <div className="space-y-2">{p.tags.map(t => (<div key={t} className="flex items-center gap-2 text-sm text-white/40"><div className="w-1.5 h-1.5 rounded-full bg-violet-500"/>{t}</div>))}</div>
              </div>
              <Link href="/#contact" data-hover className="block card rounded-2xl p-5 group border border-violet-500/8 hover:border-violet-500/20 transition-colors">
                <p className="mono text-[10px] text-white/20 mb-1.5 uppercase tracking-widest">Interested?</p>
                <p className="text-white/40 text-sm group-hover:text-white transition-colors">Let's build together →</p>
              </Link>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
