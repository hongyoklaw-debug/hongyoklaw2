import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLawApp } from '../../context/LawAppContext';

export const ArticleDetailPage: React.FC = () => {
  const { selectedArticle, articles, viewArticleDetail, setActiveTab } = useLawApp();
  const [copied, setCopied] = useState(false);

  // Fallback to first article if none selected
  const article = selectedArticle || articles[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
    <div className="w-full bg-[#faf8f2] min-h-screen py-6 sm:py-10 lg:py-16">
      {/* Dynamic Reading Progress Bar Top Indicator */}
      <div className="fixed top-16 sm:top-20 left-0 right-0 h-1 bg-[#e7e4dc] z-40">
        <div className="h-full bg-[#b58428] w-2/3"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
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
        <div className="max-w-4xl mx-auto mb-8 sm:mb-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="px-3.5 py-1 rounded-full bg-[#0b4f52]/10 text-[#0b4f52] font-hanken text-xs font-bold">
              {article.category}
            </span>
            <span className="text-xs text-[#717973] font-hanken">สาระความรู้ทางกฎหมาย</span>
          </div>

          <h1 className="font-syne text-xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight mb-4 sm:mb-6 leading-snug">
            {article.title}
          </h1>

          {/* Author Meta & Share Actions Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3 sm:py-4 border-t border-b border-[#e7e4dc]">
            <div className="flex items-center gap-3 sm:gap-3.5">
              <img
                alt={article.author}
                src={article.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ'}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[#b58428] shadow-xs shrink-0"
              />
              <div className="text-left">
                <p className="font-syne text-sm font-bold text-[#0b4f52]">{article.author}</p>
                <p className="font-hanken text-xs text-[#717973]">
                  {article.date} • อ่าน {article.readTimeMinutes || 3} นาที • {article.views?.toLocaleString() || 0} วิว
                </p>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                title="คัดลอกลิงก์บทความ"
                className="px-3 py-1.5 rounded-lg bg-white border border-[#e7e4dc] text-xs font-hanken text-[#556059] hover:text-[#0b4f52] hover:border-[#0b4f52] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'คัดลอกแล้ว' : 'แชร์ลิงก์'}</span>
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
          <div className="max-w-4xl mx-auto mb-8 sm:mb-12 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[#e7e4dc]">
            <img
              alt={article.title}
              src={article.coverImage}
              referrerPolicy="no-referrer"
              className="w-full h-[220px] sm:h-[380px] lg:h-[460px] object-cover"
            />
          </div>
        )}

        {/* Two-Column Editorial Reading Layout */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Article Body Column */}
          <div className="lg:col-span-8 bg-white p-5 sm:p-8 lg:p-12 rounded-xl sm:rounded-2xl border border-[#e7e4dc] shadow-sm">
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
                    p: ({ children }) => (
                      <p className="font-hanken text-[#2d3a33] text-sm sm:text-base leading-relaxed mb-4 whitespace-pre-line">
                        {children}
                      </p>
                    ),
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
                  ผู้เชี่ยวชาญด้าน{article.category} พร้อมให้คำปรึกษาและวางแผนกลยุทธ์ทางกฎหมายเพื่อปกป้องสิทธิประโยชน์สูงสุดของลูกความ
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

          {/* Right Sticky Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Dynamic Table of Contents (if headings found) or Article Overview */}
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
    </div>
  );
};
