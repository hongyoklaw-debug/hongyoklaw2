import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { Article } from '../../types';

export const ArticlesPage: React.FC = () => {
  const { articles, viewArticleDetail, setActiveTab } = useLawApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('ทั้งหมด');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const categories = Array.from(
    new Set([
      'ทั้งหมด',
      'กฎหมายธุรกิจและองค์กร',
      'กฎหมายแรงงานและการจ้างงาน',
      'คดีแพ่งและพาณิชย์',
      'กฎหมายครอบครัวและมรดก',
      ...articles.map(a => a.category).filter(Boolean)
    ])
  );

  // Filter & search
  const filteredArticles = articles.filter(art => {
    if (!art.isPublished) return false;
    const matchCat = selectedCat === 'ทั้งหมด' || art.category === selectedCat;
    const matchSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (art.tags && art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchCat && matchSearch;
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    if (sortBy === 'popular') return (b.views || 0) - (a.views || 0);
    return 0; // maintain default order
  });

  const featuredArticle = articles.find(a => a.isFeatured && a.isPublished) || articles[0];
  const gridArticles = sortedArticles.filter(a => a.id !== featuredArticle?.id);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <div className="w-full bg-[#faf8f2] min-h-screen py-6 sm:py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-hanken text-[#717973] mb-4 sm:mb-6 overflow-x-auto whitespace-nowrap">
          <button onClick={() => setActiveTab('home')} className="hover:text-[#0b4f52] transition-colors shrink-0">
            หน้าแรก
          </button>
          <span className="material-symbols-outlined text-[14px] shrink-0">chevron_right</span>
          <span className="text-[#0b4f52] font-semibold truncate">คลังบทความและองค์ความรู้กฎหมาย</span>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-[#b58428]"></span>
              <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
                LEGAL INSIGHTS &amp; THAI JURISPRUDENCE
              </span>
            </div>
            <h1 className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight">
              บทความและบทวิเคราะห์ทางกฎหมาย
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#0b4f52]/10 text-[#0b4f52] font-hanken text-xs font-bold">
              48 บทวิเคราะห์ทางวิชาการ
            </span>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-white p-3.5 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-sm mb-8 sm:mb-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-hanken text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedCat === cat
                    ? 'bg-[#0b4f52] text-white shadow-xs'
                    : 'bg-[#faf8f2] text-[#556059] hover:bg-[#e9e5dc] hover:text-[#0b4f52]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & Sort Selector */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full lg:w-auto shrink-0">
            <div className="relative flex-grow lg:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#717973] text-[18px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="ค้นหาตามหัวข้อ, กฎหมาย..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#faf8f2] text-[#1b1c19] text-xs font-hanken border border-[#d6dfd9] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'latest' | 'popular')}
              className="py-2 px-3 rounded-lg bg-[#faf8f2] text-xs font-hanken border border-[#d6dfd9] text-[#556059] focus:outline-none cursor-pointer"
            >
              <option value="latest">เรียงตามล่าสุด</option>
              <option value="popular">ยอดอ่านสูงสุด</option>
            </select>
          </div>
        </div>

        {/* FEATURED ARTICLE HERO BANNER (Screen 3 Highlight) */}
        {featuredArticle && selectedCat === 'ทั้งหมด' && !searchQuery && (
          <div
            onClick={() => viewArticleDetail(featuredArticle)}
            className="mb-10 sm:mb-14 bg-white rounded-2xl overflow-hidden border border-[#e7e4dc] shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
          >
            <div className="lg:col-span-7 relative h-52 sm:h-80 lg:h-auto overflow-hidden bg-[#0b4f52]/10">
              {featuredArticle.coverImage ? (
                <img
                  alt={featuredArticle.title}
                  src={featuredArticle.coverImage}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#0b4f52] font-syne font-bold">
                  HONGYOK LAW
                </div>
              )}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                <span className="px-2.5 sm:px-3.5 py-1 rounded-md bg-[#b58428] text-white font-hanken text-[11px] sm:text-xs font-bold shadow-md">
                  บทความวิเคราะห์เด่นประจำสัปดาห์
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0b4f52]/10 text-[#0b4f52] font-hanken text-[11px] sm:text-xs font-bold">
                    {featuredArticle.category}
                  </span>
                  <span className="text-xs text-[#717973] font-hanken flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">schedule</span>
                    อ่าน {featuredArticle.readTimeMinutes} นาที
                  </span>
                </div>
                <h2 className="font-syne text-lg sm:text-xl lg:text-2xl text-[#0b4f52] font-bold mb-2 sm:mb-3 leading-snug group-hover:text-[#b58428] transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="font-hanken text-xs sm:text-sm text-[#556059] leading-relaxed mb-4 sm:mb-6 line-clamp-3 sm:line-clamp-4">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-[#f0eee8] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    alt={featuredArticle.author}
                    src={featuredArticle.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ'}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-[#e7e4dc]"
                  />
                  <div>
                    <p className="font-hanken text-xs font-bold text-[#0b4f52]">{featuredArticle.author}</p>
                    <p className="font-hanken text-[11px] text-[#717973]">{featuredArticle.date}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#b58428] group-hover:translate-x-1 transition-transform">
                  อ่านฉบับเต็ม <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 3-COLUMN ARTICLES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {(selectedCat === 'ทั้งหมด' && !searchQuery ? gridArticles : sortedArticles).map(art => (
            <article
              key={art.id}
              onClick={() => viewArticleDetail(art)}
              className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-[#e7e4dc] transition-all duration-300 group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden bg-[#0b4f52]/10">
                {art.coverImage ? (
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={art.title}
                    src={art.coverImage}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#0b4f52] font-syne font-bold">
                    HONGYOK LAW
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-md bg-[#0b4f52] text-white font-hanken text-[11px] font-semibold tracking-wider shadow-sm">
                    {art.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#717973] font-hanken mb-3">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">calendar_today</span>
                      {art.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">visibility</span>
                      {art.views?.toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-syne text-base lg:text-lg text-[#0b4f52] font-bold mb-3 leading-snug group-hover:text-[#b58428] transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="font-hanken text-xs text-[#556059] leading-relaxed mb-6 line-clamp-3">
                    {art.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#f2efe7] flex items-center justify-between font-hanken text-xs">
                  <span className="text-[#717973] font-medium">{art.author}</span>
                  <span className="text-[#0b4f52] group-hover:text-[#b58428] font-bold inline-flex items-center gap-1 transition-colors">
                    อ่านเนื้อหา <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-center gap-2 mb-20">
          <button className="px-3.5 py-2 rounded-lg bg-white border border-[#e7e4dc] text-xs font-hanken text-[#717973] hover:text-[#0b4f52] hover:border-[#0b4f52] transition-colors cursor-pointer">
            ก่อนหน้า
          </button>
          <button className="w-9 h-9 rounded-lg bg-[#0b4f52] text-white text-xs font-hanken font-bold shadow-xs">
            1
          </button>
          <button className="w-9 h-9 rounded-lg bg-white border border-[#e7e4dc] text-xs font-hanken text-[#556059] hover:border-[#0b4f52] transition-colors">
            2
          </button>
          <button className="w-9 h-9 rounded-lg bg-white border border-[#e7e4dc] text-xs font-hanken text-[#556059] hover:border-[#0b4f52] transition-colors">
            3
          </button>
          <button className="px-3.5 py-2 rounded-lg bg-white border border-[#e7e4dc] text-xs font-hanken text-[#717973] hover:text-[#0b4f52] hover:border-[#0b4f52] transition-colors cursor-pointer">
            ถัดไป
          </button>
        </div>

        {/* NEWSLETTER SUBSCRIPTION BANNER */}
        <div className="rounded-2xl bg-[#0b3a26] text-white p-8 lg:p-12 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="material-symbols-outlined text-[#efbf6a] text-[36px] mb-3">mark_email_read</span>
            <h3 className="font-syne text-2xl lg:text-3xl font-bold mb-3">
              รับบทวิเคราะห์กฎหมายเชิงลึกและฎีกาใหม่ส่งตรงถึงอีเมล
            </h3>
            <p className="font-hanken text-xs sm:text-sm text-[#a2d1b5] mb-8 leading-relaxed">
              สรุปคำพิพากษาศาลฎีกาที่น่าสนใจ การปรับปรุงกฎหมายภาษี และกลยุทธ์การบริหารสัญญาธุรกิจ โดยทีมทนายความ HONGYOK LAW
            </p>

            {newsletterSubscribed ? (
              <div className="p-4 rounded-xl bg-[#051f14] border border-[#efbf6a]/40 text-[#efbf6a] text-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">verified</span>
                <span>ขอบพระคุณสำหรับการลงทะเบียน เราได้บันทึกอีเมลของท่านเข้าสู่ระบบรับข่าวสารเรียบร้อยแล้ว</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="กรอกอีเมลธุรกิจของท่าน..."
                  className="flex-grow px-5 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#efbf6a]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-lg bg-[#efbf6a] hover:bg-[#d8a855] text-[#051f14] font-hanken text-sm font-bold shadow-md transition-colors cursor-pointer"
                >
                  ติดตามจดหมายข่าว
                </button>
              </form>
            )}
            <p className="font-hanken text-[11px] text-[#a2d1b5]/70 mt-4">
              * เราเคารพสิทธิส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) และท่านสามารถกดยกเลิกได้ตลอดเวลา
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
