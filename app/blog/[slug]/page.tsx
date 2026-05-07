import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { RiArrowLeftLine, RiCalendarLine, RiTimeLine } from "react-icons/ri";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CustomCursor from "@/app/components/CustomCursor";
import ShareButton from "@/app/components/ShareButton";
import { getBlogPosts, getBlogPostBySlug } from "@/app/services/blogService";
import { renderMarkdown } from "@/app/lib/markdown";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} — Tangkas Risdianto`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  const html = renderMarkdown(post.content);
  return (
    <main>
      <div className="noise-layer" />
      <div className="scan-line" />
      <CustomCursor />
      <Navbar />
      <article className="pb-24">
        {/* Cover */}
        <div
          className={`relative w-full h-72 lg:h-96 bg-gradient-to-br ${post.coverGradient} overflow-hidden mb-14`}
        >
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover object-top opacity-30"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 wrap pb-10">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="px-2.5 py-1 rounded-full border mono text-[11px]"
                style={{
                  borderColor: `${post.tagColor}40`,
                  backgroundColor: `${post.tagColor}15`,
                  color: post.tagColor,
                }}
              >
                {post.tag}
              </span>
              <span className="flex items-center gap-1.5 text-white/35 mono text-xs">
                <RiCalendarLine size={11} />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5 text-white/35 mono text-xs">
                <RiTimeLine size={11} />
                {post.readTime}
              </span>
            </div>
            <div className="flex justify-between items-end gap-4">
              <h1 className="text-3xl lg:text-5xl font-bold text-white max-w-3xl leading-snug">
                {post.title}
              </h1>
              <ShareButton />
            </div>
          </div>
        </div>

        <div className="wrap">
          <Link
            href="/blog"
            data-hover
            className="inline-flex items-center gap-1.5 text-white/25 hover:text-white text-sm mono mb-10 transition-colors"
          >
            <RiArrowLeftLine size={13} /> All Articles
          </Link>
          <div className="grid lg:grid-cols-[1fr_260px] gap-14">
            <div>
              <p className="text-white/45 text-lg leading-relaxed mb-8 pl-4 border-l-2 border-violet-500/40 italic">
                {post.excerpt}
              </p>
              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
            <aside className="space-y-4">
              <div className="card rounded-2xl p-5">
                <p className="mono text-[10px] text-white/20 mb-3 uppercase tracking-widest">
                  Author
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/20 flex items-center justify-center mono text-violet-300 text-sm font-bold flex-shrink-0">
                    TR
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Tangkas Risdianto
                    </p>
                    <p className="text-white/25 mono text-[10px]">@tr.codes</p>
                  </div>
                </div>
              </div>
              <Link
                href="/blog"
                data-hover
                className="block card rounded-2xl p-5 group"
              >
                <p className="mono text-[10px] text-white/20 mb-1.5 uppercase tracking-widest">
                  More Posts
                </p>
                <p className="text-white/40 text-sm group-hover:text-white transition-colors">
                  ← Back to all writing
                </p>
              </Link>
            </aside>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
