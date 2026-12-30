import { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getBlogPath, getBlogPostPath, useRouter } from '../context/RouterContext';
import { BLOG_CONTENT } from '../data/blogContent';
import type { BlogPostSlug } from '../types/portfolio';

interface BlogPostPageProps {
  slug: BlogPostSlug;
}

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const { language } = useLanguage();
  const { navigate } = useRouter();
  const [linkCopied, setLinkCopied] = useState(false);

  const blog = BLOG_CONTENT[language];
  const currentIndex = blog.posts.findIndex((p) => p.slug === slug);
  const post = blog.posts[currentIndex] ?? blog.posts[0];
  const prevPost = blog.posts[(currentIndex - 1 + blog.posts.length) % blog.posts.length];
  const nextPost = blog.posts[(currentIndex + 1) % blog.posts.length];
  const hasMultiplePosts = blog.posts.length > 1;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <article className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4DE] pb-6">
          <a
            href={getBlogPath(language)}
            onClick={(e) => {
              e.preventDefault();
              navigate(getBlogPath(language));
            }}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#525866] transition-colors hover:text-[#111215]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{blog.backToBlog}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4DE] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs text-[#111215] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            {linkCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                <span className="text-[#2563EB]">{blog.linkCopiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#787F8E]" />
                <span>{blog.copyLinkLabel}</span>
              </>
            )}
          </button>
        </div>

        {/* Article header */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-[#787F8E]">
            <span className="rounded-full border border-[#2563EB]/25 bg-[#2563EB]/8 px-2.5 py-0.5 font-medium text-[#2563EB]">
              {post.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111215] sm:text-4xl sm:leading-[1.14]">
            {post.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#525866] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5 border-b border-[#E4E4DE] pb-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#E4E4DE] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#525866]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Article body */}
        <div className="mt-10 space-y-6">
          {post.blocks.map((block, index) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={index}
                  className="pt-4 font-display text-2xl font-semibold tracking-tight text-[#111215]"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'paragraph') {
              return (
                <p
                  key={index}
                  className="text-base leading-[1.75] text-[#333842] sm:text-[17px]"
                >
                  {block.text}
                </p>
              );
            }

            if (block.type === 'list') {
              return (
                <ul
                  key={index}
                  className="space-y-3 rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6"
                >
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#333842] sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            if (block.type === 'code') {
              return (
                <figure
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#1E2430] bg-[#0E1014]"
                >
                  {block.label && (
                    <figcaption className="border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#9CA3AF]">
                      {block.label}
                    </figcaption>
                  )}
                  <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E5E7EB] sm:text-[13px]">
                    <code>{block.code}</code>
                  </pre>
                </figure>
              );
            }

            return (
              <aside
                key={index}
                className="rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/6 p-6"
              >
                <p className="font-mono text-[11px] font-medium tracking-widest text-[#2563EB] uppercase">
                  {block.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#111215] sm:text-[15px]">
                  {block.text}
                </p>
              </aside>
            );
          })}
        </div>

        {/* Author card on warm-stone surface for dark portrait contrast */}
        <div className="mt-12 flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E4E4DE] bg-gradient-to-r from-[#FFFFFF] to-[#ECECE6] pr-6">
          <div className="h-24 w-24 shrink-0 overflow-hidden bg-[#ECECE6] pt-2">
            <img
              src="/images/tomas-hero.webp"
              alt="Tomáš Kanský"
              width={797}
              height={948}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="py-4">
            <p className="font-display text-base font-semibold text-[#111215]">
              Tomáš Kanský
            </p>
            <p className="font-mono text-[11px] text-[#2563EB]">{blog.authorRole}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
              {blog.authorBio}
            </p>
          </div>
        </div>

        {/* Prev / Next post navigation */}
        {hasMultiplePosts && (
          <nav
            aria-label="Blog pagination"
            className="mt-10 grid gap-4 border-t border-[#E4E4DE] pt-8 sm:grid-cols-2"
          >
            <a
              href={getBlogPostPath(prevPost.slug, language)}
              onClick={(e) => {
                e.preventDefault();
                navigate(getBlogPostPath(prevPost.slug, language));
              }}
              className="group rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-5 transition-colors hover:border-[#111215]/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#787F8E]">
                <ArrowLeft className="h-3 w-3" />
                <span>{blog.prevPostLabel}</span>
              </span>
              <p className="mt-2 font-display text-base font-semibold text-[#111215] group-hover:text-[#2563EB]">
                {prevPost.title}
              </p>
            </a>

            <a
              href={getBlogPostPath(nextPost.slug, language)}
              onClick={(e) => {
                e.preventDefault();
                navigate(getBlogPostPath(nextPost.slug, language));
              }}
              className="group rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-5 text-right transition-colors hover:border-[#111215]/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#787F8E]">
                <span>{blog.nextPostLabel}</span>
                <ArrowRight className="h-3 w-3" />
              </span>
              <p className="mt-2 font-display text-base font-semibold text-[#111215] group-hover:text-[#2563EB]">
                {nextPost.title}
              </p>
            </a>
          </nav>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#111215] p-8 text-[#F7F7F5] sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold">{blog.ctaHeading}</h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">{blog.ctaText}</p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F7F7F5] px-5 py-2.5 text-sm font-semibold text-[#111215] transition-colors hover:bg-[#60A5FA]"
          >
            <span>{blog.ctaButton}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
