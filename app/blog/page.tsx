import Link from 'next/link';
import Image from 'next/image';
import { RiArrowLeftLine, RiCalendarLine, RiTimeLine, RiArrowRightLine } from 'react-icons/ri';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import CustomCursor from '@/app/components/CustomCursor';
import { getBlogPosts } from '@/app/services/blogService';

export const metadata = { title: 'Blog — Tangkas Risdianto', description: 'Writing on fullstack development, mobile, and building products.' };

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <main>
      <div className="noise-layer" /><div className="scan-line" />
      <CustomCursor />
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="wrap mb-16">
          <Link href="/" data-hover className="inline-flex items-center gap-1.5 text-white/25 hover:text-white text-sm mono mb-10 transition-colors">
            <RiArrowLeftLine size={13} /> Back
          </Link>
          <div className="slabel mb-4">Blog</div>
          <h1 className="text-6xl lg:text-7xl font-bold text-white mb-3">Writing.</h1>
          <div className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 mb-5" />
          <p className="text-white/30 text-lg max-w-lg">Thoughts on fullstack development, mobile apps, and building products people actually use.</p>
        </div>
        <div className="wrap">
          {/* Featured */}
          {posts[0] && (
            <Link href={`/blog/${posts[0].slug}`} data-hover className="group block mb-6">
              <div className="card rounded-3xl overflow-hidden grid lg:grid-cols-2">
                <div className={`relative h-64 lg:h-auto bg-gradient-to-br ${posts[0].coverGradient} overflow-hidden`}>
                  {posts[0].coverImage && <Image src={posts[0].coverImage} alt={posts[0].title} fill className="object-cover object-top opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700" />}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0e0e1f]/70 hidden lg:block" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded-full border mono text-[11px]" style={{ borderColor:`${posts[0].tagColor}40`, backgroundColor:`${posts[0].tagColor}18`, color:posts[0].tagColor }}>
                      {posts[0].tag}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 mono text-[10px] text-white/30">Featured</div>
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4 mono text-[11px] text-white/25">
                      <span className="flex items-center gap-1"><RiCalendarLine size={11} />{posts[0].date}</span>
                      <span className="flex items-center gap-1"><RiTimeLine size={11} />{posts[0].readTime}</span>
                    </div>
                    <h2 className="text-white text-2xl lg:text-3xl font-bold leading-snug mb-4 group-hover:text-violet-200 transition-colors">{posts[0].title}</h2>
                    <p className="text-white/35 leading-relaxed">{posts[0].excerpt}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-violet-400 mono text-sm">
                    Read article <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          )}
          <div className="grid md:grid-cols-2 gap-5">
            {posts.slice(1).map(post => (
              <Link key={post.id} href={`/blog/${post.slug}`} data-hover className="group block">
                <div className="card rounded-3xl overflow-hidden h-full">
                  <div className={`relative h-40 bg-gradient-to-br ${post.coverGradient} overflow-hidden`}>
                    {post.coverImage && <Image src={post.coverImage} alt={post.title} fill className="object-cover object-top opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1f] via-transparent to-transparent" />
                    <div className="absolute top-3 left-4">
                      <span className="px-2 py-0.5 rounded-full border mono text-[10px]" style={{ borderColor:`${post.tagColor}35`, backgroundColor:`${post.tagColor}12`, color:post.tagColor }}>{post.tag}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold leading-snug mb-2 group-hover:text-violet-200 transition-colors">{post.title}</h3>
                    <p className="text-white/30 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <div className="mt-3 flex items-center gap-1 text-violet-400 mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      Read <RiArrowRightLine size={11} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
