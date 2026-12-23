import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, User } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { COFFEE_BLOG_ARTICLES } from '../data/coffeeBlog';
import { getBlogArticleBySlug, translateBlogArticle } from '../i18n/dataBlog';
import { translateCategoryName } from '../i18n';

export const CoffeeBlogView: React.FC = () => {
  const { dict, locale, navigate, selectedBlogSlug } = useMarketplace();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const localizedArticles = useMemo(
    () => COFFEE_BLOG_ARTICLES.map((article) => translateBlogArticle(article, locale)),
    [locale]
  );

  const categories = useMemo(
    () => Array.from(new Set(localizedArticles.map((a) => a.category))),
    [localizedArticles]
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'ALL') return localizedArticles;
    return localizedArticles.filter((a) => a.category === activeCategory);
  }, [localizedArticles, activeCategory]);

  // Article Detail Reader (/blog/:slug)
  if (selectedBlogSlug) {
    const rawArticle = getBlogArticleBySlug(selectedBlogSlug);
    const article = translateBlogArticle(rawArticle, locale);
    const relatedArticles = localizedArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
    const relatedCatLabel = translateCategoryName(article.relatedCatalogCategory, locale);

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigate('blog', { blogSlug: null });
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A6B2F] hover:text-[#18181B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dict.blogBackToAll}</span>
          </a>
        </div>

        <article className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-xs">
          <div className="aspect-[16/8] max-h-[420px] w-full bg-[#F8F7F4] overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <header className="space-y-4 border-b border-[#E5E7EB] pb-6">
              {/* Unboxed inline metadata — no static pill boxes */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                <span className="font-semibold text-[#9A6B2F]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.readTimeMinutes} {dict.blogMinRead}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#1F1A17]">
                {article.title}
              </h1>

              <p className="text-base text-[#52525B] leading-relaxed max-w-3xl">
                {article.excerpt}
              </p>

              <div className="flex items-center gap-2 text-xs text-[#52525B] pt-1">
                <User className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                <span className="font-semibold text-[#18181B]">
                  {article.authorName}
                </span>
                <span aria-hidden="true">—</span>
                <span>{article.authorRole}</span>
              </div>
            </header>

            {/* Key Takeaways block */}
            <section
              aria-labelledby="article-key-takeaways"
              className="bg-[#F8F7F4] border border-[#E6E0D6] rounded-xl p-5 sm:p-6 space-y-3"
            >
              <h2
                id="article-key-takeaways"
                className="font-display text-xl font-semibold text-[#1F1A17]"
              >
                {dict.blogKeyTakeaways}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#3F3F46]">
                {article.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Article Body Sections */}
            <div className="space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-3.5 max-w-[72ch]">
                  <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.7] text-[#3F3F46]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="pt-1 space-y-2 text-sm text-[#52525B]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9A6B2F] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Related Marketplace Action */}
            <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                  {dict.blogRelatedCatalogLabel}
                </p>
                <p className="text-sm font-semibold text-[#18181B]">
                  {relatedCatLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('catalog', {
                    filters: { category: article.relatedCatalogCategory, subcategory: 'ALL' },
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#18181B] text-white text-sm font-semibold hover:bg-[#27272A] transition-colors"
              >
                <span>{dict.blogBrowseRelatedBtn}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Further Guides */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
            {dict.blogMoreGuidesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedArticles.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('blog', { blogSlug: item.slug });
                }}
                className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:border-[#9A6B2F] transition-colors flex flex-col shadow-2xs"
              >
                <div className="aspect-[16/10] bg-[#F8F7F4] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#52525B]">
                      {item.category} · {item.readTimeMinutes} {dict.blogMinRead}
                    </p>
                    <h3 className="text-sm font-semibold text-[#18181B] group-hover:text-[#9A6B2F] line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6B2F]">
                    <span>{dict.blogReadGuideBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Blog Index (/blog) — 5 Original Helpful Articles
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-3 border-b border-[#E5E7EB] pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>{dict.blogEyebrow}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1A17] max-w-3xl">
          {dict.blogTitle}
        </h1>
        <p className="text-base text-[#52525B] max-w-2xl leading-relaxed">
          {dict.blogSubtitle}
        </p>

        {/* Functional Category Filter Tabs */}
        <div className="pt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              activeCategory === 'ALL'
                ? 'bg-[#18181B] text-white'
                : 'bg-[#F8F7F4] border border-[#E5E7EB] text-[#52525B] hover:border-[#9A6B2F]'
            }`}
          >
            {dict.blogAllTopics}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#18181B] text-white'
                  : 'bg-[#F8F7F4] border border-[#E5E7EB] text-[#52525B] hover:border-[#9A6B2F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <article
            key={article.slug}
            className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:border-[#9A6B2F] transition-colors flex flex-col justify-between shadow-2xs"
          >
            <div>
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('blog', { blogSlug: article.slug });
                }}
                className="block aspect-[4/3] bg-[#F8F7F4] overflow-hidden"
              >
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                />
              </a>

              <div className="p-5 space-y-3">
                {/* Clean unboxed metadata with typographic separators */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                  <span className="font-semibold text-[#9A6B2F]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {article.readTimeMinutes} {dict.blogMinRead}
                  </span>
                </div>

                <h2 className="font-display text-xl font-semibold text-[#18181B] leading-snug">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('blog', { blogSlug: article.slug });
                    }}
                    className="hover:text-[#9A6B2F] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>

                <p className="text-sm text-[#52525B] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 flex items-center justify-between border-t border-[#E5E7EB]">
              <span className="text-xs text-[#52525B] truncate pe-2">
                {article.authorName}
              </span>
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('blog', { blogSlug: article.slug });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6B2F] hover:text-[#18181B] whitespace-nowrap shrink-0"
              >
                <span>{dict.blogReadGuideBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
