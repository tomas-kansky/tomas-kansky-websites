import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getBlogPostPath, getHomePath, useRouter } from '../context/RouterContext';
import { BLOG_CONTENT } from '../data/blogContent';
import type { BlogCategoryKey } from '../types/portfolio';

export function BlogPage() {
  const { language } = useLanguage();
  const { navigate } = useRouter();
  const blog = BLOG_CONTENT[language];
  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryKey>('all');

  const categories = useMemo(() => {
    const seen = new Map<Exclude<BlogCategoryKey, 'all'>, string>();
    for (const post of blog.posts) {
      if (!seen.has(post.category)) {
        seen.set(post.category, post.categoryLabel);
      }
    }
    return [
      { key: 'all' as BlogCategoryKey, label: blog.allFilterLabel },
      ...Array.from(seen.entries()).map(([key, label]) => ({ key, label })),
    ];
  }, [blog.posts, blog.allFilterLabel]);

  const sortedPosts = useMemo(() => {
    const filtered =
      selectedCategory === 'all'
        ? blog.posts
        : blog.posts.filter((post) => post.category === selectedCategory);
    return [...filtered].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [blog.posts, selectedCategory]);

  return (
    <div className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <a
          href={getHomePath(language)}
          onClick={(e) => {
            e.preventDefault();
            navigate(getHomePath(language));
          }}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#525866] transition-colors hover:text-[#111215]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{blog.backHome}</span>
        </a>

        <header className="mt-8 border-b border-[#E4E4DE] pb-10">
          <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
            {blog.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#111215] sm:text-5xl sm:leading-[1.08]">
            {blog.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg">
            {blog.subtitle}
          </p>

          {categories.length > 2 && (
            <div
              role="group"
              aria-label={blog.eyebrow}
              className="mt-8 flex flex-wrap gap-2"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[#111215] bg-[#111215] text-[#F7F7F5]'
                        : 'border-[#E4E4DE] bg-[#FFFFFF] text-[#525866] hover:border-[#111215]/40 hover:text-[#111215]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Article list */}
        <section aria-label={blog.eyebrow} className="mt-10 space-y-6">
          {sortedPosts.length === 0 ? (
            <div className="rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-8 text-sm text-[#525866]">
              {blog.emptyState}
            </div>
          ) : (
            sortedPosts.map((post) => {
              const postPath = getBlogPostPath(post.slug, language);
              return (
                <article
                  key={post.slug}
                  className="group rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111215]/30 sm:p-8"
                >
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

                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#111215] sm:text-[26px]">
                    <a
                      href={postPath}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(postPath);
                      }}
                      className="transition-colors group-hover:text-[#2563EB] focus:outline-none focus-visible:underline"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#525866] sm:text-base">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DE] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E4E4DE] bg-[#F7F7F5] px-2.5 py-1 font-mono text-[11px] text-[#525866]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={postPath}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(postPath);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#111215] transition-colors group-hover:text-[#2563EB]"
                    >
                      <span>{blog.readMoreLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              );
            })
          )}
        </section>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#111215] p-8 text-[#F7F7F5] sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">{blog.ctaHeading}</h2>
            <p className="mt-2 max-w-xl text-sm text-[#9CA3AF]">{blog.ctaText}</p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F7F7F5] px-6 py-3 text-sm font-semibold text-[#111215] transition-colors hover:bg-[#60A5FA]"
          >
            <span>{blog.ctaButton}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
