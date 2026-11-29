import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { Article } from '../../types';

interface HomePageProps {
  onOpenConsultation?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const { articles, practiceAreas, viewArticleDetail, setActiveTab, addInquiry, contactInfo } = useLawApp();

  // Quick form state
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) return;
    addInquiry({
      clientName: quickName,
      phone: quickPhone,
      category: 'ขอคำปรึกษาคดีความทั่วไป',
      message: 'ส่งข้อมูลขอนัดหมายปรึกษาคดีความเบื้องต้นผ่านหน้าแรกของเว็บไซต์'
    });
    setSubmitted(true);
    setTimeout(() => {
      setQuickName('');
      setQuickPhone('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#fdfbf6] via-[#faf8f2] to-[#f4f1e9] pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Subtle warm gold & soft emerald decorative atmospheric glow */}
        <div className="absolute -top-40 right-1/4 w-[650px] h-[650px] rounded-full bg-[#e8b965]/10 blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-[#0b4f52]/5 blur-[120px] pointer-events-none"></div>

        {/* Swan Wing Motif SVG Ambient Accent */}
        <div className="absolute top-8 right-6 lg:right-16 opacity-10 pointer-events-none w-48 h-48 sm:w-80 sm:h-80 lg:w-[480px] lg:h-[480px]">
          <svg className="w-full h-full text-[#0b4f52]" fill="none" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M200 40C200 40 180 80 140 120C100 160 50 180 20 220C-10 260 0 320 50 350C100 380 170 360 210 320C260 270 290 190 280 130C270 70 230 40 200 40Z"
              fill="currentColor"
              fillOpacity="0.12"
            ></path>
            <path
              d="M200 40C220 80 260 110 310 130C360 150 390 200 380 250C370 300 330 350 270 360C210 370 160 320 180 260C200 200 210 120 200 40Z"
              stroke="currentColor"
              strokeWidth="1.2"
            ></path>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center">
          {/* Main Headline */}
          <h1 className="font-syne text-2xl sm:text-5xl lg:text-6xl text-[#0b4f52] font-bold tracking-tight max-w-4xl mb-4 sm:mb-6">
            HONGYOK LAW <span className="text-[#b58428] font-normal block sm:inline">CO., LTD.</span>
          </h1>

          {/* Thai Subtitle */}
          <p className="font-hanken text-sm sm:text-base lg:text-xl text-[#2d3a33] max-w-3xl mb-8 sm:mb-10 leading-relaxed font-normal px-2">
            ที่ปรึกษากฎหมายและทนายความผู้เชี่ยวชาญ คุ้มครองสิทธิ ประสานผลประโยชน์ ด้วยความซื่อตรง ยึดมั่นความถูกต้องและหลักนิติธรรมตามมาตรฐานสากล
          </p>

          {/* CTA Buttons Group */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-16">
            <button
              onClick={() => {
                if (onOpenConsultation) onOpenConsultation();
                else {
                  const elem = document.getElementById('consultation-form');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg bg-[#0b4f52] text-white font-hanken text-sm font-semibold shadow-md hover:shadow-xl hover:bg-[#083e40] transition-all group cursor-pointer"
            >
              <span className="material-symbols-outlined text-[#e8b965] group-hover:rotate-12 transition-transform">gavel</span>
              <span>ปรึกษาทนายความ</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg bg-white text-[#0b4f52] border border-[#d6dfd9] hover:border-[#0b4f52] hover:bg-[#f6f9f7] font-hanken text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>บริการทางกฎหมายของเรา (17 บริการ)</span>
              <span className="material-symbols-outlined text-[#0b4f52] text-base">arrow_forward</span>
            </button>
          </div>

          {/* Key Trust Metrics Strip */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-[0_4px_24px_rgba(11,79,82,0.06)] border border-[#e7e4dc]">
            <div className="flex flex-col items-center text-center p-2 sm:p-3 border-r border-b sm:border-b-0 border-[#f0eee8]">
              <span className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold">15+</span>
              <span className="font-hanken text-[11px] sm:text-xs text-[#1b1c19] uppercase tracking-wider mt-1 font-semibold">
                ประสบการณ์ว่าความ
              </span>
              <span className="font-hanken text-[10px] sm:text-xs text-[#717973] mt-0.5">ในศาลสถิตย์ยุติธรรม</span>
            </div>

            <div className="flex flex-col items-center text-center p-2 sm:p-3 border-b sm:border-b-0 md:border-r border-[#f0eee8]">
              <span className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#b58428] font-bold">98%</span>
              <span className="font-hanken text-[11px] sm:text-xs text-[#1b1c19] uppercase tracking-wider mt-1 font-semibold">
                อัตราผลสัมฤทธิ์คดี
              </span>
              <span className="font-hanken text-[10px] sm:text-xs text-[#717973] mt-0.5">คดีธุรกิจและพาณิชย์</span>
            </div>

            <div className="flex flex-col items-center text-center p-2 sm:p-3 border-r md:border-r border-[#f0eee8]">
              <span className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold">25+</span>
              <span className="font-hanken text-[11px] sm:text-xs text-[#1b1c19] uppercase tracking-wider mt-1 font-semibold">
                ทนายความเชี่ยวชาญ
              </span>
              <span className="font-hanken text-[10px] sm:text-xs text-[#717973] mt-0.5">และที่ปรึกษากฎหมาย</span>
            </div>

            <div className="flex flex-col items-center text-center p-2 sm:p-3">
              <span className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#2c676a] font-bold">300+</span>
              <span className="font-hanken text-[11px] sm:text-xs text-[#1b1c19] uppercase tracking-wider mt-1 font-semibold">
                ลูกค้าองค์กรชั้นนำ
              </span>
              <span className="font-hanken text-[10px] sm:text-xs text-[#717973] mt-0.5">ในและต่างประเทศ</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="w-full bg-[#f4f1e9] py-12 sm:py-20 lg:py-28 relative border-t border-b border-[#e9e5dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Visual & Image Side with Prestige Frame */}
            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#0b4f52]/10 to-[#e8b965]/15 rounded-2xl blur-xl"></div>
              <div className="relative bg-white rounded-xl overflow-hidden shadow-xl border border-[#e4e0d6]">
                <img
                  className="w-full h-auto aspect-[16/7.5] object-cover transition-transform duration-700 hover:scale-[1.01]"
                  alt="บริษัท หงษ์หยก ลอว์ จำกัด (HONGYOK LAW CO., LTD.)"
                  src="/assets/hongyok_banner.svg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Narrative Content Side */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className="w-8 h-[2px] bg-[#b58428]"></span>
                <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
                  ABOUT HONGYOK LAW
                </span>
              </div>
              <h2 className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight mb-4 sm:mb-6">
                เกี่ยวกับเรา • สถาบันกฎหมายแห่งความไว้วางใจ
              </h2>
              <div className="space-y-3 sm:space-y-4 font-hanken text-sm sm:text-base text-[#2d3a33] leading-relaxed">
                <p>
                  <strong className="text-[#0b4f52] font-semibold">บริษัท หงษ์หยก ลอว์ จำกัด (HONGYOK LAW CO., LTD.)</strong>{' '}
                  ก่อตั้งขึ้นด้วยปณิธานแน่วแน่ในการเป็นเสาหลักทางนิติศาสตร์ ให้คำปรึกษาเชิงยุทธศาสตร์และปฏิบัติการดำเนินคดีความที่มีความซับซ้อนสูงแก่องค์กรธุรกิจ นักลงทุนสถาบัน และครอบครัวผู้ทรงเกียรติ
                </p>
                <p>
                  เราผสมผสานความลึกซึ้งของกฎหมายไทยเข้ากับวิสัยทัศน์สากล ทีมทนายความของเรายึดถือมาตรฐานจริยธรรมขั้นสูงสุด ไม่เพียงมุ่งแก้ปัญหาข้อพิพาทเฉพาะหน้า แต่สร้างเกราะคุ้มกันและทางออกเชิงโครงสร้าง เพื่อความยั่งยืนของผลประโยชน์แห่งลูกความ
                </p>
              </div>

              {/* Quote Highlight */}
              <div className="my-4 sm:my-6 pl-4 sm:pl-5 py-2.5 sm:py-3 border-l-4 border-[#b58428] bg-white rounded-r-lg shadow-sm">
                <p className="font-hanken text-sm sm:text-base italic text-[#0b4f52] font-medium">
                  “ความซื่อสัตย์คือรากฐาน นิติศาสตร์คือเครื่องมือ ความเป็นธรรมคือเป้าหมายสูงสุดของหงษ์หยก ลอว์”
                </p>
              </div>

              {/* Core Values Pills */}
              <div className="pt-2 flex flex-wrap gap-2 sm:gap-3">
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-white border border-[#e2dfd6] shadow-sm">
                  <span className="material-symbols-outlined text-[#0b4f52] text-[18px] sm:text-[20px]">psychology</span>
                  <span className="font-hanken text-[11px] sm:text-xs font-semibold text-[#1b1c19]">ความเชี่ยวชาญเฉพาะทาง (Specialization)</span>
                </div>
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-white border border-[#e2dfd6] shadow-sm">
                  <span className="material-symbols-outlined text-[#b58428] text-[18px] sm:text-[20px]">balance</span>
                  <span className="font-hanken text-[11px] sm:text-xs font-semibold text-[#1b1c19]">จริยธรรมวิชาชีพ (Integrity)</span>
                </div>
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-white border border-[#e2dfd6] shadow-sm">
                  <span className="material-symbols-outlined text-[#2c676a] text-[18px] sm:text-[20px]">trending_up</span>
                  <span className="font-hanken text-[11px] sm:text-xs font-semibold text-[#1b1c19]">มุ่งเน้นผลลัพธ์ (Result-Oriented)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS SECTION */}
      <section className="w-full bg-[#faf8f2] py-12 sm:py-20 lg:py-28" id="practice-areas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className="w-8 h-[2px] bg-[#b58428]"></span>
                <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
                  LEGAL EXPERTISE &amp; PRACTICE
                </span>
              </div>
              <h2 className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight">
                ผลงานและความเชี่ยวชาญของทนายความ
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <p className="font-hanken text-xs sm:text-sm text-[#556059] max-w-md leading-relaxed">
                ครอบคลุมมิติทางกฎหมายสำคัญ 17 สาขาบริการ พร้อมทีมทนายความดำเนินคดีทั่วราชอาณาจักร
              </p>
              <button
                onClick={() => {
                  setActiveTab('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0b4f52]/10 hover:bg-[#0b4f52] text-[#0b4f52] hover:text-white font-hanken text-xs font-semibold transition-all cursor-pointer"
              >
                <span>ดูทั้งหมด 17 บริการ</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Notarial Services Attorney Signature Banner */}
          <div className="mb-8 p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-[#0b4f52] to-[#12403d] text-white shadow-md border border-[#b58428]/40 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#efbf6a] text-[#0b4f52] flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[28px] sm:text-[32px]">verified</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#efbf6a] text-[#0b4f52]">
                    บริการพิเศษ
                  </span>
                  <span className="font-hanken text-xs text-[#a2d1b5]">
                    Authorized by Lawyers Council of Thailand
                  </span>
                </div>
                <h3 className="font-syne text-lg sm:text-xl font-bold text-white">
                  ทนายความผู้ทำคำรับรองเอกสารและลายมือชื่อ (Notarial Services Attorney)
                </h3>
                <p className="font-hanken text-xs sm:text-sm text-[#d4e8de] mt-1 leading-relaxed max-w-3xl">
                  รับรองลายมือชื่อแท้จริง รับรองสำเนาเอกสาร รับรองคำแปล และรับรองเอกสารเพื่อนำไปใช้ในต่างประเทศ สถานทูต และนิติบุคคลข้ามชาติ
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => {
                  setActiveTab('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#efbf6a] text-[#0b4f52] font-hanken text-xs sm:text-sm font-bold hover:bg-[#f6d38b] transition-all cursor-pointer shadow-sm text-center"
              >
                ดูรายละเอียดบริการ Notary
              </button>
            </div>
          </div>

          {/* 8 Featured Practice Cards in a Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
            {practiceAreas.slice(0, 8).map((area) => (
              <div
                key={area.id}
                className="group flex flex-col justify-between p-5 sm:p-7 rounded-xl bg-white border border-[#e7e4dc] hover:border-[#b58428]/50 hover:shadow-[0_12px_28px_rgba(11,79,82,0.08)] transition-all duration-300 shadow-sm hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#0b4f52]/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-[#0b4f52] transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[#0b4f52] group-hover:text-[#e8b965] text-[24px] sm:text-[28px] transition-colors">
                      {area.iconName}
                    </span>
                  </div>
                  <span className="font-hanken text-xs text-[#b58428] uppercase tracking-wider block mb-2 font-semibold">
                    {area.categoryTag}
                  </span>
                  <h3 className="font-syne text-lg text-[#0b4f52] font-bold mb-2 sm:mb-3">
                    {area.title}
                  </h3>
                  <p className="font-hanken text-xs sm:text-sm text-[#556059] leading-relaxed mb-4 sm:mb-6 line-clamp-3">
                    {area.description}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="pt-3 sm:pt-4 flex items-center justify-between text-[#0b4f52] group-hover:text-[#b58428] font-hanken text-xs font-semibold transition-colors border-t border-[#f2efe7] cursor-pointer"
                >
                  <span>รายละเอียดและขั้นตอน</span>
                  <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
                    arrow_right_alt
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* Center Call-to-action button to view all 17 services */}
          <div className="flex justify-center">
            <button
              onClick={() => {
                setActiveTab('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0b4f52] text-white font-hanken font-semibold hover:bg-[#083e40] transition-all shadow-md cursor-pointer text-sm"
            >
              <span className="material-symbols-outlined text-[#efbf6a] text-[20px]">gavel</span>
              <span>ดูรายละเอียดบริการทางกฎหมายครบทั้ง 17 บริการ</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. LATEST ARTICLES SECTION */}
      <section className="w-full bg-[#f4f1e9] py-12 sm:py-20 lg:py-28 relative border-t border-b border-[#e9e5dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
              <span className="w-6 h-[2px] bg-[#b58428]"></span>
              <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
                LEGAL INSIGHTS &amp; PUBLICATIONS
              </span>
              <span className="w-6 h-[2px] bg-[#b58428]"></span>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl lg:text-4xl text-[#0b4f52] font-bold tracking-tight mb-2 sm:mb-3">
              บทความกฎหมายและสาระน่ารู้
            </h2>
            <p className="font-hanken text-xs sm:text-sm text-[#556059]">
              อัปเดตข้อกฎหมายและแนวทางปฏิบัติที่ทันต่อสถานการณ์ วิเคราะห์โดยคณะทนายความประจำสำนัก
            </p>
          </div>

          {/* 3 Article Preview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
            {articles.slice(1, 4).map((art) => (
              <article
                key={art.id}
                onClick={() => viewArticleDetail(art)}
                className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-[#e7e4dc] transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden bg-[#0b4f52]/10">
                  {art.coverImage ? (
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={art.title}
                      src={art.coverImage}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#0b4f52] font-syne font-bold">
                      HONGYOK LAW
                    </div>
                  )}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                    <span className="px-2.5 sm:px-3 py-1 rounded-md bg-[#0b4f52] text-white font-hanken text-[10px] sm:text-[11px] font-semibold tracking-wider shadow-sm">
                      {art.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-hanken text-xs text-[#717973] mb-2 sm:mb-3">
                      <span className="material-symbols-outlined text-[15px] sm:text-[16px]">calendar_today</span>
                      <span>{art.date}</span>
                    </div>
                    <h3 className="font-syne text-base sm:text-lg text-[#0b4f52] font-bold mb-2 sm:mb-3 leading-snug group-hover:text-[#b58428] transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="font-hanken text-xs text-[#556059] leading-relaxed mb-4 sm:mb-6 line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 font-hanken text-xs text-[#0b4f52] font-semibold group-hover:text-[#b58428] transition-colors pt-3 border-t border-[#f2efe7]">
                    <span>อ่านบทความฉบับเต็ม</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Centered All Articles CTA */}
          <div className="flex justify-center">
            <button
              onClick={() => {
                setActiveTab('articles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg bg-white border border-[#d6dfd9] text-[#0b4f52] font-hanken font-semibold hover:border-[#b58428] hover:text-[#b58428] transition-all shadow-sm cursor-pointer text-sm"
            >
              <span>ดูบทความทั้งหมด</span>
              <span className="material-symbols-outlined text-base">menu_book</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. QUICK CONSULTATION PROMPT SECTION */}
      <section className="w-full bg-[#faf8f2] py-10 sm:py-16" id="consultation-form">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="rounded-2xl bg-white p-5 sm:p-8 lg:p-12 shadow-[0_8px_30px_rgba(11,79,82,0.06)] border border-[#e4e0d6] relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#e8b965]/10 blur-3xl pointer-events-none"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="font-hanken text-xs uppercase tracking-widest text-[#b58428] font-bold mb-2 block">
                  Direct Counsel Service
                </span>
                <h3 className="font-syne text-xl sm:text-2xl lg:text-3xl text-[#0b4f52] font-bold mb-2 sm:mb-3">
                  นัดหมายปรึกษาคดีความเบื้องต้น
                </h3>
                <p className="font-hanken text-xs sm:text-sm text-[#556059] leading-relaxed">
                  กรอกข้อมูลเพื่อรับการประเมินสิทธิทางคดี ทีมทนายความจะติดต่อกลับโดยเร็วที่สุด พร้อมรักษาความลับของท่านเป็นความลับขั้นสูงสุดแห่งวิชาชีพ
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                {submitted ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600">check_circle</span>
                    <span>ได้รับข้อมูลคำขอปรึกษาแล้ว ทีมทนายความจะติดต่อกลับภายใน 24 ชม.</span>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="flex flex-col gap-3">
                    <input
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] text-[#1b1c19] border border-[#d6dfd9] placeholder:text-[#717973] font-hanken text-sm focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40 focus:border-[#0b4f52] transition-all"
                      placeholder="ชื่อ-นามสกุล / บริษัท"
                      type="text"
                      required
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                    />
                    <input
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] text-[#1b1c19] border border-[#d6dfd9] placeholder:text-[#717973] font-hanken text-sm focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40 focus:border-[#0b4f52] transition-all"
                      placeholder="เบอร์โทรศัพท์สำหรับติดต่อกลับ"
                      type="tel"
                      required
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white font-hanken text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 font-semibold cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#e8b965]">send</span>
                      <span>ส่งข้อมูลขอรับคำปรึกษา</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SUMMARY STRIP (Dark Luxurious Element before footer) */}
      <section className="w-full bg-[#0b3a26] text-white py-8 sm:py-12 relative shadow-xl border-t border-[#134932]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 items-start">
            {/* Phone Strip Item */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#051f14] border border-[#e8b965]/20 flex items-center justify-center text-[#efbf6a] shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[24px]">support_agent</span>
              </div>
              <div>
                <span className="font-hanken text-[11px] uppercase tracking-wider text-[#a2d1b5] block">สายด่วนปรึกษา 24 ชม.</span>
                <a
                  href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
                  className="font-syne text-lg text-white font-bold block mt-0.5 hover:text-[#efbf6a] transition-colors"
                >
                  {contactInfo.phone}
                </a>
                <span className="font-hanken text-xs text-[#efbf6a] block mt-0.5">ติดต่อสำนักงาน / ปรึกษาด่วน</span>
              </div>
            </div>

            {/* Email Strip Item */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#051f14] border border-[#a2d1b5]/20 flex items-center justify-center text-[#a2d1b5] shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[24px]">mail</span>
              </div>
              <div>
                <span className="font-hanken text-[11px] uppercase tracking-wider text-[#a2d1b5] block">ติดต่อผ่านอีเมล</span>
                <span className="font-hanken text-sm text-white font-semibold block mt-0.5 truncate">{contactInfo.email}</span>
                <span className="font-hanken text-xs text-[#a2d1b5]/80 block mt-0.5">ตอบกลับภายใน 24 ชม.</span>
              </div>
            </div>

            {/* Address Strip Item */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#051f14] border border-[#97d1d4]/20 flex items-center justify-center text-[#97d1d4] shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[24px]">apartment</span>
              </div>
              <div>
                <span className="font-hanken text-[11px] uppercase tracking-wider text-[#a2d1b5] block">ที่ตั้งสำนักงาน</span>
                <p className="font-hanken text-xs text-white/90 leading-snug mt-0.5">
                  {contactInfo.address}
                </p>
              </div>
            </div>

            {/* Office Hours Strip Item */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#051f14] border border-[#e8b965]/20 flex items-center justify-center text-[#efbf6a] shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[24px]">schedule</span>
              </div>
              <div>
                <span className="font-hanken text-[11px] uppercase tracking-wider text-[#a2d1b5] block">เวลาทำการสำนักงาน</span>
                <span className="font-hanken text-sm text-white font-semibold block mt-0.5">จันทร์ - ศุกร์</span>
                <span className="font-hanken text-xs text-[#a2d1b5]/80 block mt-0.5">08:30 - 17:30 น. (หยุดเสาร์-อาทิตย์)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
