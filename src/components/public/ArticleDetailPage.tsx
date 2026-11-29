import React, { useState, useMemo, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLawApp } from '../../context/LawAppContext';

export const ArticleDetailPage: React.FC = () => {
  const { selectedArticle, articles, viewArticleDetail, setActiveTab, incrementArticleViews } = useLawApp();
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string>('');
  const [lightboxAlt, setLightboxAlt] = useState<string>('');
  const [lightboxZoom, setLightboxZoom] = useState<number>(1);

  // Fallback to first article if none selected
  const article = selectedArticle || articles[0];

  // Increment view counter automatically on reading
  useEffect(() => {
    if (article?.id) {
      incrementArticleViews(article.id);
    }
  }, [article?.id]);

  // User-configurable or article-specified image display preferences
  const [activeWidth, setActiveWidth] = useState<'standard' | 'wide' | 'full'>(
    article?.coverWidth || 'wide'
  );
  const [activeFit, setActiveFit] = useState<'original' | 'contain' | 'cover'>(
    article?.coverFit || 'original'
  );

  // Reading Layout: 'wide' (default: expansive, balanced, no awkward blank voids), 'full' (100% full screen), 'sidebar' (two-column)
  const [readingLayout, setReadingLayout] = useState<'wide' | 'full' | 'sidebar'>('wide');

  const containerClass = useMemo(() => {
    if (readingLayout === 'full') return 'w-full max-w-[98%] xl:max-w-[95%] mx-auto';
    if (readingLayout === 'wide') return 'w-full max-w-5xl lg:max-w-6xl mx-auto';
    return 'w-full max-w-7xl mx-auto';
  }, [readingLayout]);

  useEffect(() => {
    if (article) {
      setActiveWidth(article.coverWidth || 'wide');
      setActiveFit(article.coverFit || 'original');
    }
  }, [article?.id, article?.coverWidth, article?.coverFit]);

  // Update browser tab title dynamically for this specific article
  useEffect(() => {
    if (article?.title) {
      const prevTitle = document.title;
      document.title = `${article.title} | บริษัท หงษ์หยก ลอว์ จำกัด (HONGYOK LAW)`;
      return () => {
        document.title = prevTitle;
      };
    }
  }, [article?.title]);

  // Generate dedicated direct permalink for this article (?article=slug_or_id)
  const getDirectArticleUrl = () => {
    try {
      const url = new URL(window.location.origin + window.location.pathname);
      if (article) {
        url.searchParams.set('article', article.slug || article.id);
      }
      return url.toString();
    } catch {
      return window.location.href;
    }
  };

  const handleCopyLink = () => {
    const directUrl = getDirectArticleUrl();
    navigator.clipboard.writeText(directUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const openLightbox = (src: string, alt?: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt || article?.title || 'ภาพบทความ');
    setLightboxZoom(1);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxZoom(1);
  };

  // Keyboard escape listener for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const relatedArticles = articles
    .filter(a => a.id !== article?.id && a.isPublished)
    .slice(0, 3);

  // Extract headings for dynamic Table of Contents
  const headings = useMemo(() => {
    if (!article?.content) return [];
    const lines = article.content.split('\n');
    const result: { title: string; level: number }[] = [];
    for (const line of lines) {
      const matchH2 = line.match(/^##\s+(.+)$/);
      const matchH3 = line.match(/^###\s+(.+)$/);
      if (matchH2) {
        result.push({ title: matchH2[1].replace(/\*\*/g, '').trim(), level: 2 });
      } else if (matchH3) {
        result.push({ title: matchH3[1].replace(/\*\*/g, '').trim(), level: 3 });
      }
    }
    return result;
  }, [article?.content]);

  if (!article) {
    return (
      <div className="w-full bg-[#faf8f2] min-h-[60vh] flex flex-col items-center justify-center p-8">
        <span className="material-symbols-outlined text-4xl text-[#717973] mb-2">article</span>
        <h2 className="text-xl font-syne font-bold text-[#0b4f52]">ไม่พบบทความที่ต้องการ</h2>
        <button
          onClick={() => setActiveTab('articles')}
          className="mt-4 px-4 py-2 bg-[#0b4f52] text-white rounded-lg text-xs font-semibold cursor-pointer"
        >
          กลับสู่คลังบทความ
        </button>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#faf8f2] min-h-screen py-6 sm:py-10 lg:py-14">
      <div className={`${containerClass} px-3 sm:px-6 lg:px-8 transition-all duration-300`}>
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-hanken text-[#717973] mb-4 sm:mb-6 overflow-hidden">
          <button onClick={() => setActiveTab('home')} className="hover:text-[#0b4f52] transition-colors shrink-0 cursor-pointer">
            หน้าแรก
          </button>
          <span className="material-symbols-outlined text-[14px] shrink-0">chevron_right</span>
          <button onClick={() => setActiveTab('articles')} className="hover:text-[#0b4f52] transition-colors shrink-0 cursor-pointer">
            คลังบทความ
          </button>
          <span className="material-symbols-outlined text-[14px] shrink-0">chevron_right</span>
          <span className="text-[#0b4f52] font-semibold truncate">{article.title}</span>
        </div>

        {/* Article Editorial Header */}
        <div className="w-full mb-6 sm:mb-8 text-left">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="px-3.5 py-1 rounded-full bg-[#0b4f52]/10 text-[#0b4f52] font-hanken text-xs font-bold">
              {article.category}
            </span>
            <span className="text-xs text-[#717973] font-hanken">สาระความรู้ทางกฎหมาย</span>
          </div>

          <h1 className="font-syne text-xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight mb-4 sm:mb-6 leading-snug">
            {article.title}
          </h1>

          {/* Author Meta, Layout Switcher & Share Actions Bar */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 py-3 sm:py-4 border-t border-b border-[#e7e4dc]">
            <div className="flex items-center gap-3 sm:gap-3.5">
              <img
                alt={article.author}
                src={article.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ'}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[#b58428] shadow-xs shrink-0"
              />
              <div className="text-left">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-syne text-sm font-bold text-[#0b4f52]">{article.author}</p>
                  {article.authorRole && (
                    <span className="px-2 py-0.5 rounded-md bg-[#0b4f52]/10 text-[#0b4f52] text-[11px] font-hanken font-semibold">
                      {article.authorRole}
                    </span>
                  )}
                </div>
                <p className="font-hanken text-xs text-[#717973]">
                  {article.date} • อ่าน {article.readTimeMinutes || 3} นาที • {article.views?.toLocaleString() || 0} วิว
                </p>
              </div>
            </div>

            {/* Reading Layout & Share Actions Bar */}
            <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
              {/* Reading Layout Controls */}
              <div className="inline-flex rounded-lg p-0.5 bg-[#eae7df] border border-[#d6dfd9] text-xs font-hanken">
                <button
                  type="button"
                  onClick={() => setReadingLayout('wide')}
                  title="โหมดกว้างสบายตาเต็มหน้า (แนะนำ - ลบช่องว่างด้านข้าง)"
                  className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                    readingLayout === 'wide'
                      ? 'bg-[#0b4f52] text-white shadow-xs font-bold'
                      : 'text-[#556059] hover:text-[#0b4f52]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">view_agenda</span>
                  <span>กว้างเต็มหน้า</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingLayout('full')}
                  title="โหมดขยายเต็มหน้าจอ 100%"
                  className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                    readingLayout === 'full'
                      ? 'bg-[#0b4f52] text-white shadow-xs font-bold'
                      : 'text-[#556059] hover:text-[#0b4f52]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">fit_screen</span>
                  <span>เต็มจอสุด</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingLayout('sidebar')}
                  title="โหมดสองคอลัมน์ (พร้อมแถบสารบัญด้านข้าง)"
                  className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                    readingLayout === 'sidebar'
                      ? 'bg-[#0b4f52] text-white shadow-xs font-bold'
                      : 'text-[#556059] hover:text-[#0b4f52]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">vertical_split</span>
                  <span className="hidden sm:inline">พร้อมแถบข้าง</span>
                </button>
              </div>

              {/* Share & Print buttons */}
              <button
                onClick={handleCopyLink}
                title="คัดลอกลิงก์เฉพาะของบทความนี้ สำหรับส่งต่อหรือแชร์ลงโซเชียลมีเดีย"
                className={`px-3 py-1.5 rounded-lg border text-xs font-hanken transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  copied
                    ? 'bg-[#0b4f52] text-white border-[#0b4f52]'
                    : 'bg-white border-[#e7e4dc] text-[#0b4f52] hover:border-[#0b4f52] hover:bg-[#f6f9f7]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px] text-[#b58428]">
                  {copied ? 'check_circle' : 'link'}
                </span>
                <span className="font-semibold">
                  {copied ? 'คัดลอกลิงก์แล้ว!' : 'แชร์ลิงก์'}
                </span>
              </button>
              <button
                onClick={() => window.print()}
                title="พิมพ์หรือบันทึกเป็น PDF"
                className="w-8 h-8 rounded-lg bg-white border border-[#e7e4dc] text-[#556059] hover:text-[#0b4f52] flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">print</span>
              </button>
            </div>
          </div>
        </div>

        {/* Featured Cover Photo */}
        {article.coverImage && (
          <div
            className={`mb-8 sm:mb-12 transition-all duration-300 ${
              readingLayout === 'full' || activeWidth === 'full'
                ? 'w-full'
                : 'w-full'
            }`}
          >
            {/* Image Area Display Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5 px-1 sm:px-2 text-xs font-hanken">
              <div className="flex items-center gap-1.5 text-[#556059]">
                <span className="material-symbols-outlined text-[16px] text-[#0b4f52]">photo_size_select_actual</span>
                <span className="font-semibold text-[#0b4f52]">พื้นที่แสดงภาพบทความ:</span>
                <span className="text-[#717973] hidden sm:inline">
                  {activeFit === 'original' ? 'แสดงขนาดจริงเต็มรูป (ไม่ตัดขอบ/ข้อความครบ)' : activeFit === 'cover' ? 'ครอบตัดเป็นแบนเนอร์' : 'พอดีกรอบ'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 ml-auto">
                {/* Width Controls */}
                <div className="inline-flex rounded-lg p-0.5 bg-[#eae7df] border border-[#d6dfd9]">
                  <button
                    type="button"
                    onClick={() => setActiveWidth('standard')}
                    title="ขนาดกรอบมาตรฐาน (896px)"
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      activeWidth === 'standard'
                        ? 'bg-white text-[#0b4f52] shadow-2xs'
                        : 'text-[#556059] hover:text-[#0b4f52]'
                    }`}
                  >
                    พอดีกรอบ
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveWidth('wide')}
                    title="ขยายพื้นที่กว้างพิเศษ (1152px) แนะนำสำหรับอินโฟกราฟิก/แบนเนอร์"
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      activeWidth === 'wide'
                        ? 'bg-white text-[#0b4f52] shadow-2xs font-bold'
                        : 'text-[#556059] hover:text-[#0b4f52]'
                    }`}
                  >
                    กว้างพิเศษ
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveWidth('full')}
                    title="ขยายเต็มหน้าจอ (1280px)"
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      activeWidth === 'full'
                        ? 'bg-white text-[#0b4f52] shadow-2xs font-bold'
                        : 'text-[#556059] hover:text-[#0b4f52]'
                    }`}
                  >
                    เต็มจอ
                  </button>
                </div>

                {/* Aspect Ratio / Fit Controls */}
                <div className="inline-flex rounded-lg p-0.5 bg-[#eae7df] border border-[#d6dfd9]">
                  <button
                    type="button"
                    onClick={() => setActiveFit('original')}
                    title="คงขนาดจริงและสัดส่วนเต็มรูป ไม่ตัดท่อนบน/ท่อนล่าง ตัวหนังสือในภาพไม่หาย"
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                      activeFit === 'original'
                        ? 'bg-[#0b4f52] text-white shadow-2xs font-bold'
                        : 'text-[#556059] hover:text-[#0b4f52]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">aspect_ratio</span>
                    <span>ขนาดจริงไม่ตัดขอบ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFit('cover')}
                    title="ครอบตัดพอดีกรอบแนวยาว"
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      activeFit === 'cover'
                        ? 'bg-[#0b4f52] text-white shadow-2xs font-bold'
                        : 'text-[#556059] hover:text-[#0b4f52]'
                    }`}
                  >
                    แบนเนอร์
                  </button>
                </div>

                {/* Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => openLightbox(article.coverImage, article.title)}
                  title="เปิดดูภาพความละเอียดสูง 100% เต็มหน้าจอ"
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#d6dfd9] text-[#0b4f52] hover:border-[#0b4f52] text-[11px] font-semibold flex items-center gap-1 shadow-2xs cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">fullscreen</span>
                  <span className="hidden sm:inline">ดูรูปขยาย</span>
                </button>
              </div>
            </div>

            {/* Main Image Container */}
            <div
              onClick={() => openLightbox(article.coverImage, article.title)}
              className="group relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#e7e4dc] bg-[#fbf9f4] cursor-zoom-in"
            >
              <img
                alt={article.title}
                src={article.coverImage}
                referrerPolicy="no-referrer"
                className={`transition-all duration-300 ${
                  activeFit === 'original'
                    ? 'w-full h-auto max-h-[85vh] object-contain block mx-auto'
                    : activeFit === 'contain'
                    ? 'w-full max-h-[640px] sm:max-h-[720px] object-contain block mx-auto py-2'
                    : 'w-full h-[260px] sm:h-[420px] lg:h-[540px] object-cover'
                }`}
              />

              {/* Hover Badge Overlay */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-xs text-white text-[11px] font-hanken px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md pointer-events-none">
                <span className="material-symbols-outlined text-[14px] text-[#efbf6a]">zoom_in</span>
                <span>คลิกเพื่อดูรูปภาพขนาดเต็มความละเอียดสูง 100%</span>
              </div>
            </div>
          </div>
        )}

        {/* Editorial Reading Layout */}
        <div className="w-full">
          {readingLayout === 'sidebar' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Main Article Body Column */}
              <div className="lg:col-span-8 bg-white p-6 sm:p-8 lg:p-12 rounded-2xl border border-[#e7e4dc] shadow-sm">
            {/* Lead Summary Excerpt (If provided and different from title) */}
            {article.summary && article.summary !== article.title && (
              <div className="p-5 rounded-xl bg-[#faf8f2] border-l-4 border-[#0b4f52] mb-8">
                <p className="font-hanken text-base sm:text-lg text-[#0b4f52] font-medium leading-relaxed">
                  {article.summary}
                </p>
              </div>
            )}

            {/* Dynamic Article Content rendered via ReactMarkdown */}
            <div className="markdown-body font-hanken text-[#2d3a33] text-base leading-relaxed">
              {article.content ? (
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="font-syne text-2xl sm:text-3xl text-[#0b4f52] font-bold pt-4 pb-2 border-t border-[#f0eee8] mt-8 first:mt-0 first:border-0 first:pt-0">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="font-syne text-xl sm:text-2xl text-[#0b4f52] font-bold pt-4 pb-2 border-t border-[#f0eee8] mt-8 first:mt-0 first:border-0 first:pt-0">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="font-syne text-lg sm:text-xl text-[#0b4f52] font-bold mt-6 mb-2">
                        {children}
                      </h3>
                    ),
                    p: ({ node, children }) => {
                      // Check if node contains block-level elements like img, figure, div
                      const hasBlockChild = node?.children?.some(
                        (child: any) =>
                          child.type === 'element' &&
                          (child.tagName === 'img' ||
                            child.tagName === 'figure' ||
                            child.tagName === 'div' ||
                            child.tagName === 'table')
                      );

                      if (hasBlockChild) {
                        return (
                          <div className="font-hanken text-[#2d3a33] text-sm sm:text-base leading-relaxed mb-4">
                            {children}
                          </div>
                        );
                      }

                      return (
                        <p className="font-hanken text-[#2d3a33] text-sm sm:text-base leading-relaxed mb-4 whitespace-pre-line">
                          {children}
                        </p>
                      );
                    },
                    ul: ({ children }) => (
                      <ul className="space-y-2 pl-6 list-disc text-sm sm:text-base text-[#414943] my-4 font-hanken">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="space-y-2 pl-6 list-decimal text-sm sm:text-base text-[#414943] my-4 font-hanken">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="leading-relaxed pl-1">{children}</li>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="my-6 p-5 bg-[#faf8f2] border-l-4 border-[#b58428] rounded-r-xl font-hanken italic text-[#0b4f52] font-medium text-base">
                        {children}
                      </blockquote>
                    ),
                    hr: () => <hr className="my-8 border-[#e7e4dc]" />,
                    strong: ({ children }) => (
                      <strong className="font-bold text-[#0b4f52]">{children}</strong>
                    ),
                    code: ({ children }) => (
                      <code className="px-1.5 py-0.5 rounded bg-[#f4f1e9] text-xs font-mono text-[#0b4f52]">
                        {children}
                      </code>
                    ),
                    img: ({ src, alt }) => (
                      <figure
                        className="my-8 group cursor-pointer"
                        onClick={() => src && openLightbox(src, alt || '')}
                      >
                        <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[#e7e4dc] bg-[#faf8f2] shadow-sm hover:shadow-md transition-shadow relative">
                          <img
                            src={src}
                            alt={alt || 'ภาพประกอบบทความ'}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto max-h-[850px] object-contain mx-auto"
                          />
                          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-xs pointer-events-none">
                            <span className="material-symbols-outlined text-[14px] text-[#efbf6a]">zoom_in</span>
                            <span>คลิกดูรูปขยาย</span>
                          </div>
                        </div>
                        {alt && (
                          <figcaption className="text-center text-xs text-[#717973] font-hanken mt-2.5 flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">image</span>
                            <span>{alt}</span>
                          </figcaption>
                        )}
                      </figure>
                    ),
                  }}
                >
                  {article.content}
                </ReactMarkdown>
              ) : (
                <p className="text-[#717973] italic">ไม่มีเนื้อหาเพิ่มเติมในบทความนี้</p>
              )}
            </div>

            {/* Tags Strip */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#f0eee8] flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-md bg-[#faf8f2] text-xs font-hanken text-[#556059] border border-[#e7e4dc]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Dynamic Author Bio Card */}
            <div className="mt-10 p-6 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] flex flex-col sm:flex-row items-center gap-5">
              <img
                alt={article.author}
                src={article.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ'}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#b58428] shrink-0 shadow-sm"
              />
              <div className="flex-grow text-center sm:text-left">
                <p className="font-syne text-sm font-bold text-[#0b4f52]">{article.author}</p>
                <p className="font-hanken text-xs text-[#b58428] font-semibold mb-1">
                  {article.authorRole || 'คณะทนายความและที่ปรึกษากฎหมาย • สำนักกฎหมาย HONGYOK LAW'}
                </p>
                <p className="font-hanken text-xs text-[#717973] leading-relaxed">
                  {article.authorRole?.includes('แอดมิน') ||
                  article.authorRole?.toLowerCase().includes('admin') ||
                  article.author?.includes('แอดมิน') ||
                  article.author?.toLowerCase().includes('admin') ||
                  article.authorRole?.includes('ผู้ดูแลระบบ') ||
                  article.author?.includes('ผู้ดูแลระบบ') ||
                  article.authorRole?.includes('กองบรรณาธิการ') ||
                  article.authorRole?.includes('สื่อสารองค์กร')
                    ? 'ฝ่ายบริหารจัดการข้อมูลและเผยแพร่องค์ความรู้ทางกฎหมาย บริษัท หงษ์หยก ลอว์ จำกัด เพื่อประโยชน์แก่ประชาชนและภาคธุรกิจ'
                    : `ผู้เชี่ยวชาญด้าน${article.category} พร้อมให้คำปรึกษาและวางแผนกลยุทธ์ทางกฎหมายเพื่อปกป้องสิทธิประโยชน์สูงสุดของลูกความ`}
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-lg bg-[#0b4f52] text-white text-xs font-hanken font-semibold shadow-xs hover:bg-[#083e40] transition-colors shrink-0 cursor-pointer"
              >
                นัดหมายปรึกษา
              </button>
            </div>
          </div>

          {/* Right Sticky Sidebar Column (Never leaves an empty void) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 lg:self-start">
              {/* Dynamic Table of Contents */}
              {headings.length > 0 ? (
                <div className="bg-white p-6 rounded-2xl border border-[#e7e4dc] shadow-sm">
                  <h3 className="font-syne text-base text-[#0b4f52] font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#b58428] text-[20px]">format_list_bulleted</span>
                    สารบัญเนื้อหาบทความ
                  </h3>
                  <ul className="space-y-2.5 font-hanken text-xs text-[#556059]">
                    {headings.map((h, i) => (
                      <li
                        key={i}
                        className={`hover:text-[#0b4f52] transition-colors pb-1 border-b border-[#f5f3ec] last:border-none ${
                          h.level === 3 ? 'pl-3 text-[#717973]' : 'font-medium'
                        }`}
                      >
                        {i + 1}. {h.title}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="bg-white p-6 rounded-2xl border border-[#e7e4dc] shadow-sm">
                  <h3 className="font-syne text-base text-[#0b4f52] font-bold mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#b58428] text-[20px]">info</span>
                    ข้อมูลบทความ
                  </h3>
                  <div className="space-y-2 text-xs font-hanken text-[#556059]">
                    <div className="flex justify-between py-1 border-b border-[#f5f3ec]">
                      <span className="text-[#717973]">หมวดหมู่:</span>
                      <span className="font-semibold text-[#0b4f52]">{article.category}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#f5f3ec]">
                      <span className="text-[#717973]">ผู้เขียน:</span>
                      <span className="font-semibold text-[#0b4f52]">{article.author}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#f5f3ec]">
                      <span className="text-[#717973]">วันที่เผยแพร่:</span>
                      <span>{article.date}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#717973]">การเข้าชม:</span>
                      <span>{article.views?.toLocaleString() || 0} ครั้ง</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Law Practice Record Widget */}
              <div className="bg-[#0b3a26] text-white p-6 rounded-2xl border border-[#134932] shadow-sm">
                <span className="font-hanken text-[11px] text-[#efbf6a] uppercase tracking-wider font-semibold block mb-2">
                  HONGYOK LAW PRACTICE
                </span>
                <h4 className="font-syne text-lg font-bold mb-4">สำนักกฎหมาย หงษ์หยก ลอว์</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="font-hanken text-xs text-[#a2d1b5]">ประสบการณ์ว่าความและที่ปรึกษา</span>
                    <span className="font-syne text-base font-bold text-white">25+ ปี</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="font-hanken text-xs text-[#a2d1b5]">คดีความและนิติกรรมที่ดูแล</span>
                    <span className="font-syne text-base font-bold text-[#efbf6a]">1,200+ เรื่อง</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-hanken text-xs text-[#a2d1b5]">ความพึงพอใจของลูกความ</span>
                    <span className="font-syne text-base font-bold text-white">99.4%</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Schedule Consultation Callout Widget */}
              <div className="bg-white p-6 rounded-2xl border border-[#e7e4dc] shadow-sm text-center">
                <span className="material-symbols-outlined text-[#0b4f52] text-[36px] mb-2">contact_phone</span>
                <h4 className="font-syne text-base text-[#0b4f52] font-bold mb-1">
                  ต้องการปรึกษาข้อกฎหมาย?
                </h4>
                <p className="font-hanken text-xs text-[#556059] mb-5 leading-relaxed">
                  ปรึกษาทีมทนายความผู้เชี่ยวชาญด้าน{article.category} เพื่อรับแนวทางและวางแผนคดีอย่างรัดกุม
                </p>
                <button
                  onClick={() => {
                    setActiveTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white font-hanken text-xs font-bold shadow-md transition-colors cursor-pointer"
                >
                  ส่งข้อมูลขอนัดหมายล่วงหน้า
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Expansive Wide / Full-Screen Layout (NO Awkward Blank Void on the Right) */
          <div className="bg-white p-6 sm:p-10 lg:p-14 rounded-2xl border border-[#e7e4dc] shadow-sm">
            {/* Optional Table of Contents In-line */}
            {headings.length > 0 && (
              <div className="mb-8 p-5 sm:p-6 rounded-xl bg-[#faf8f2] border border-[#e7e4dc]">
                <h3 className="font-syne text-sm font-bold text-[#0b4f52] mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#b58428] text-[18px]">format_list_bulleted</span>
                  สารบัญเนื้อหาบทความ
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-hanken text-[#556059]">
                  {headings.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 hover:text-[#0b4f52] transition-colors py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b58428] shrink-0" />
                      <span className={h.level === 3 ? 'text-[#717973]' : 'font-semibold'}>
                        {h.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Lead Summary Excerpt */}
            {article.summary && article.summary !== article.title && (
              <div className="p-5 sm:p-6 rounded-xl bg-[#faf8f2] border-l-4 border-[#0b4f52] mb-8">
                <p className="font-hanken text-base sm:text-lg text-[#0b4f52] font-medium leading-relaxed">
                  {article.summary}
                </p>
              </div>
            )}

            {/* Dynamic Article Content rendered via ReactMarkdown */}
            <div className="markdown-body font-hanken text-[#2d3a33] text-base sm:text-[17px] leading-relaxed">
              {article.content ? (
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="font-syne text-2xl sm:text-3xl text-[#0b4f52] font-bold pt-4 pb-2 border-t border-[#f0eee8] mt-8 first:mt-0 first:border-0 first:pt-0">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="font-syne text-xl sm:text-2xl text-[#0b4f52] font-bold pt-4 pb-2 border-t border-[#f0eee8] mt-8 first:mt-0 first:border-0 first:pt-0">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="font-syne text-lg sm:text-xl text-[#0b4f52] font-bold mt-6 mb-2">
                        {children}
                      </h3>
                    ),
                    p: ({ node, children }) => {
                      const hasBlockChild = node?.children?.some(
                        (child: any) =>
                          child.type === 'element' &&
                          (child.tagName === 'img' ||
                            child.tagName === 'figure' ||
                            child.tagName === 'div' ||
                            child.tagName === 'table')
                      );

                      if (hasBlockChild) {
                        return (
                          <div className="font-hanken text-[#2d3a33] text-base leading-relaxed mb-5">
                            {children}
                          </div>
                        );
                      }

                      return (
                        <p className="font-hanken text-[#2d3a33] text-base leading-relaxed mb-5 whitespace-pre-line">
                          {children}
                        </p>
                      );
                    },
                    ul: ({ children }) => (
                      <ul className="space-y-2.5 pl-6 list-disc text-base text-[#414943] my-5 font-hanken">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="space-y-2.5 pl-6 list-decimal text-base text-[#414943] my-5 font-hanken">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="leading-relaxed pl-1">{children}</li>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="my-6 p-5 sm:p-6 bg-[#faf8f2] border-l-4 border-[#b58428] rounded-r-xl font-hanken italic text-[#0b4f52] font-medium text-base sm:text-lg">
                        {children}
                      </blockquote>
                    ),
                    hr: () => <hr className="my-8 border-[#e7e4dc]" />,
                    strong: ({ children }) => (
                      <strong className="font-bold text-[#0b4f52]">{children}</strong>
                    ),
                    code: ({ children }) => (
                      <code className="px-1.5 py-0.5 rounded bg-[#f4f1e9] text-xs font-mono text-[#0b4f52]">
                        {children}
                      </code>
                    ),
                    img: ({ src, alt }) => (
                      <figure
                        className="my-8 group cursor-pointer"
                        onClick={() => src && openLightbox(src, alt || '')}
                      >
                        <div className="rounded-xl overflow-hidden border border-[#e7e4dc] bg-[#fbf9f4] shadow-sm hover:shadow-md transition-shadow">
                          <img
                            src={src}
                            alt={alt || ''}
                            className="w-full h-auto max-h-[700px] object-contain mx-auto block"
                            loading="lazy"
                          />
                        </div>
                        {alt && (
                          <figcaption className="text-center text-xs text-[#717973] mt-2 font-hanken">
                            {alt}
                          </figcaption>
                        )}
                      </figure>
                    )
                  }}
                >
                  {article.content}
                </ReactMarkdown>
              ) : (
                <p className="text-[#717973]">ไม่มีเนื้อหาสำหรับบทความนี้</p>
              )}
            </div>

            {/* Author Bio Footer Block */}
            <div className="mt-12 pt-6 border-t border-[#f0eee8] flex flex-col sm:flex-row items-center gap-4 bg-[#fbf9f4] p-5 sm:p-6 rounded-xl border border-[#e7e4dc]">
              <img
                alt={article.author}
                src={article.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ'}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border-2 border-[#b58428] shrink-0"
              />
              <div className="flex-grow text-center sm:text-left">
                <p className="font-syne text-sm font-bold text-[#0b4f52]">{article.author}</p>
                <p className="font-hanken text-xs text-[#b58428] font-semibold mb-1">
                  {article.authorRole || 'คณะทนายความและที่ปรึกษากฎหมาย • สำนักกฎหมาย HONGYOK LAW'}
                </p>
                <p className="font-hanken text-xs text-[#717973] leading-relaxed">
                  {article.authorRole?.includes('แอดมิน') ||
                  article.authorRole?.toLowerCase().includes('admin') ||
                  article.author?.includes('แอดมิน') ||
                  article.author?.toLowerCase().includes('admin') ||
                  article.authorRole?.includes('ผู้ดูแลระบบ') ||
                  article.author?.includes('ผู้ดูแลระบบ') ||
                  article.authorRole?.includes('กองบรรณาธิการ') ||
                  article.authorRole?.includes('สื่อสารองค์กร')
                    ? 'ฝ่ายบริหารจัดการข้อมูลและเผยแพร่องค์ความรู้ทางกฎหมาย บริษัท หงษ์หยก ลอว์ จำกัด เพื่อประโยชน์แก่ประชาชนและภาคธุรกิจ'
                    : `ผู้เชี่ยวชาญด้าน${article.category} พร้อมให้คำปรึกษาและวางแผนกลยุทธ์ทางกฎหมายเพื่อปกป้องสิทธิประโยชน์สูงสุดของลูกความ`}
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-lg bg-[#0b4f52] text-white text-xs font-hanken font-semibold shadow-xs hover:bg-[#083e40] transition-colors shrink-0 cursor-pointer"
              >
                นัดหมายปรึกษา
              </button>
            </div>

            {/* Bottom Balanced Widgets (Law Practice Stats & Consultation Callout) */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#0b3a26] text-white p-6 rounded-2xl border border-[#134932] shadow-sm">
                <span className="font-hanken text-[11px] text-[#efbf6a] uppercase tracking-wider font-semibold block mb-2">
                  HONGYOK LAW PRACTICE
                </span>
                <h4 className="font-syne text-lg font-bold mb-4">สำนักกฎหมาย หงษ์หยก ลอว์</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="font-hanken text-xs text-[#a2d1b5]">ประสบการณ์ว่าความและที่ปรึกษา</span>
                    <span className="font-syne text-base font-bold text-white">25+ ปี</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="font-hanken text-xs text-[#a2d1b5]">คดีความและนิติกรรมที่ดูแล</span>
                    <span className="font-syne text-base font-bold text-[#efbf6a]">1,200+ เรื่อง</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-hanken text-xs text-[#a2d1b5]">ความพึงพอใจของลูกความ</span>
                    <span className="font-syne text-base font-bold text-white">99.4%</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#faf8f2] p-6 rounded-2xl border border-[#e7e4dc] shadow-sm flex flex-col justify-between text-center sm:text-left">
                <div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
                    <span className="material-symbols-outlined text-[#0b4f52] text-[24px]">contact_phone</span>
                    <h4 className="font-syne text-base text-[#0b4f52] font-bold">
                      ต้องการปรึกษาข้อกฎหมาย?
                    </h4>
                  </div>
                  <p className="font-hanken text-xs text-[#556059] mb-4 leading-relaxed">
                    ปรึกษาทีมทนายความผู้เชี่ยวชาญด้าน{article.category} เพื่อรับแนวทางและวางแผนคดีอย่างรัดกุม รวดเร็ว และเป็นความลับ
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white font-hanken text-xs font-bold shadow-md transition-colors cursor-pointer"
                >
                  ส่งข้อมูลขอนัดหมายล่วงหน้า
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#e7e4dc]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-syne text-xl text-[#0b4f52] font-bold">บทความที่เกี่ยวข้อง</h3>
              <button
                onClick={() => {
                  setActiveTab('articles');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-hanken font-semibold text-[#b58428] hover:underline cursor-pointer"
              >
                ดูทั้งหมด →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => viewArticleDetail(rel)}
                  className="bg-white rounded-xl overflow-hidden border border-[#e7e4dc] shadow-sm hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="w-full h-40 bg-[#0b4f52]/10 overflow-hidden">
                    {rel.coverImage ? (
                      <img
                        alt={rel.title}
                        src={rel.coverImage}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-[#0b4f52]">
                        HL
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="font-hanken text-[11px] text-[#b58428] font-bold uppercase tracking-wider block mb-1">
                      {rel.category}
                    </span>
                    <h4 className="font-syne text-sm font-bold text-[#0b4f52] group-hover:text-[#b58428] transition-colors line-clamp-2 mb-2">
                      {rel.title}
                    </h4>
                    <p className="font-hanken text-xs text-[#717973]">{rel.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox / High-Resolution Image Viewer Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-6xl w-full max-h-[95vh] flex flex-col rounded-2xl overflow-hidden bg-[#141c19] border border-white/10 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#0e1614] border-b border-white/10 text-white shrink-0">
              <div className="flex items-center gap-2 overflow-hidden mr-3">
                <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">zoom_in</span>
                <p className="text-xs sm:text-sm font-hanken font-medium text-white/90 truncate">
                  {lightboxAlt || 'รูปภาพความละเอียดสูง'}
                </p>
              </div>

              {/* Zoom & Action Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex items-center gap-1 bg-white/10 rounded-lg p-0.5 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setLightboxZoom(prev => Math.max(0.75, prev - 0.25))}
                    disabled={lightboxZoom <= 0.75}
                    title="ย่อขนาด"
                    className="p-1 rounded text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                  <span className="text-[11px] font-mono px-2 text-white/90">
                    {Math.round(lightboxZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxZoom(prev => Math.min(2.5, prev + 0.25))}
                    disabled={lightboxZoom >= 2.5}
                    title="ขยายขนาด"
                    className="p-1 rounded text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxZoom(1)}
                    title="รีเซ็ตขนาด 100%"
                    className="px-1.5 py-0.5 text-[10px] font-semibold text-[#efbf6a] hover:bg-white/10 rounded cursor-pointer"
                  >
                    100%
                  </button>
                </div>

                <a
                  href={lightboxSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="เปิดรูปภาพในแท็บใหม่"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>

                <button
                  type="button"
                  onClick={closeLightbox}
                  title="ปิด (Esc)"
                  className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            </div>

            {/* Modal Image Body with Scrolling / Zoom */}
            <div className="overflow-auto flex-grow flex items-center justify-center p-2 sm:p-6 bg-[#0a0f0d]">
              <img
                src={lightboxSrc}
                alt={lightboxAlt}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${lightboxZoom})`, transformOrigin: 'center center' }}
                className="max-w-full max-h-[80vh] object-contain transition-transform duration-200 shadow-2xl rounded-lg"
              />
            </div>

            {/* Modal Footer Info */}
            <div className="px-4 py-2 bg-[#0e1614] border-t border-white/10 flex items-center justify-between text-[11px] font-hanken text-white/60">
              <span>กด Esc หรือคลิกพื้นที่ภายนอกเพื่อปิดหน้าต่าง</span>
              <span className="hidden sm:inline text-white/40">สำนักกฎหมายหงษ์หยก (Hongyok Law)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
