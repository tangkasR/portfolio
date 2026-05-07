"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { RiArrowRightLine, RiCalendarLine, RiTimeLine } from "react-icons/ri";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/app/lib/types";

interface Props {
  posts: BlogPost[];
}

export default function BlogPreview({ posts }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="blog" className="py-36 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />

      <div ref={ref} className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="slabel mb-4">Latest Writing</div>
            <h2 className="text-5xl lg:text-6xl font-bold text-white">
              From the
              <br />
              <span className="gt">blog.</span>
            </h2>
            <div className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 mt-5" />
          </div>
          <Link
            href="/blog"
            data-hover
            className="group flex items-center gap-2 text-white/30 hover:text-white transition-colors text-sm mono"
          >
            All articles{" "}
            <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Featured + two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Big card */}
          {posts[0] && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:row-span-2"
            >
              <Link
                href={`/blog/${posts[0].slug}`}
                data-hover
                className="group block h-full"
              >
                <div className="card rounded-3xl overflow-hidden h-full flex flex-col">
                  <div
                    className={`relative h-64 bg-gradient-to-br ${posts[0].coverGradient} overflow-hidden flex-shrink-0`}
                  >
                    {posts[0].coverImage && (
                      <Image
                        src={posts[0].coverImage}
                        alt={posts[0].title}
                        fill
                        className="object-cover object-top opacity-30 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1f] via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span
                        className="px-2.5 py-1 rounded-full border mono text-[11px]"
                        style={{
                          borderColor: `${posts[0].tagColor}40`,
                          backgroundColor: `${posts[0].tagColor}18`,
                          color: posts[0].tagColor,
                        }}
                      >
                        {posts[0].tag}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5">
                      <div className="flex items-center gap-3 text-white/30 mono text-[11px]">
                        <span className="flex items-center gap-1">
                          <RiCalendarLine size={10} />
                          {posts[0].date}
                        </span>
                        <span className="flex items-center gap-1">
                          <RiTimeLine size={10} />
                          {posts[0].readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <h3 className="text-white text-xl font-bold leading-snug mb-3 group-hover:text-violet-200 transition-colors">
                      {posts[0].title}
                    </h3>
                    <p className="text-white/35 text-sm leading-relaxed flex-1">
                      {posts[0].excerpt}
                    </p>
                    <div className="flex items-center gap-1.5 mt-5 text-violet-400 mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      Read article{" "}
                      <RiArrowRightLine
                        className="group-hover:translate-x-1 transition-transform"
                        size={12}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          <div className="space-y-6">
            {/* Smaller cards */}
            {posts.slice(1).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.12 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  data-hover
                  className="group block"
                >
                  <div className="card rounded-3xl overflow-hidden flex">
                    <div
                      className={`relative w-36 flex-shrink-0 bg-gradient-to-br ${post.coverGradient} overflow-hidden`}
                    >
                      {post.coverImage && (
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          className="object-cover object-top opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0e0e1f]/60" />
                    </div>
                    <div className="p-5 flex-1">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span
                          className="px-2 py-0.5 rounded-full border mono text-[10px]"
                          style={{
                            borderColor: `${post.tagColor}35`,
                            backgroundColor: `${post.tagColor}12`,
                            color: post.tagColor,
                          }}
                        >
                          {post.tag}
                        </span>
                        <span className="mono text-[10px] text-white/20">
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-white text-sm font-bold leading-snug mb-1.5 group-hover:text-violet-200 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-white/25 text-xs leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
