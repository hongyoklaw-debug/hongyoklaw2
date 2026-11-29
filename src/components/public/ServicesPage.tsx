import React, { useState, useMemo } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { PracticeArea } from '../../types';

export const ServicesPage: React.FC = () => {
  const { practiceAreas, setActiveTab, contactInfo } = useLawApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>('notarial-services');

  // Filter Categories
  const categoryFilters = [
    { id: 'all', label: 'บริการทั้งหมด', count: practiceAreas.length, icon: 'apps' },
    { id: 'litigation', label: 'งานคดีความ & ว่าความ', count: 5, icon: 'gavel' },
    { id: 'property-family', label: 'ทรัพย์สิน มรดก & ครอบครัว', count: 4, icon: 'home_work' },
    { id: 'business-ip', label: 'ธุรกิจ ลิขสิทธิ์ & เช็ค', count: 5, icon: 'business_center' },
    { id: 'special', label: 'รับรองเอกสาร & ประกันตัว', count: 3, icon: 'verified' }
  ];

  // Filter and search logic
  const filteredServices = useMemo(() => {
    return practiceAreas.filter((service) => {
      // Category match
      let matchesCategory = true;
      if (selectedCategory === 'litigation') {
        matchesCategory = ['litigation-nationwide', 'civil-case', 'criminal-case', 'appeals-supreme-court', 'narcotics-case'].includes(service.id);
      } else if (selectedCategory === 'property-family') {
        matchesCategory = ['family-law', 'real-estate', 'the-legacy', 'consumer-protection'].includes(service.id);
      } else if (selectedCategory === 'business-ip') {
        matchesCategory = ['labour-law', 'bankruptcy', 'ip-litigation', 'piracy-lawsuit', 'cheque-disputes', 'corporate-business'].includes(service.id);
      } else if (selectedCategory === 'special') {
        matchesCategory = ['notarial-services', 'bail-bond-defense', 'litigation-nationwide'].includes(service.id);
      }

      // Search match
      const query = searchQuery.trim().toLowerCase();
      let matchesSearch = true;
      if (query) {
        matchesSearch =
          service.title.toLowerCase().includes(query) ||
          service.titleEn.toLowerCase().includes(query) ||
          service.description.toLowerCase().includes(query) ||
          service.categoryTag.toLowerCase().includes(query) ||
          (service.details && service.details.some((d) => d.toLowerCase().includes(query))) ||
          (service.cases && service.cases.some((c) => c.toLowerCase().includes(query)));
      }

      return matchesCategory && matchesSearch;
    });
  }, [practiceAreas, selectedCategory, searchQuery]);

  const notarialService = practiceAreas.find((s) => s.id === 'notarial-services');

  const handleConsultClick = (_service: PracticeArea) => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#faf8f2] min-h-screen py-6 sm:py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-hanken text-[#717973] mb-4 sm:mb-6 overflow-hidden">
          <button
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#0b4f52] transition-colors shrink-0"
          >
            หน้าแรก
          </button>
          <span className="material-symbols-outlined text-[14px] shrink-0">chevron_right</span>
          <span className="text-[#0b4f52] font-semibold truncate">บริการของเรา (Legal Services)</span>
        </div>

        {/* Hero Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="w-6 h-[2px] bg-[#b58428]"></span>
            <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
              COMPREHENSIVE LEGAL PRACTICE &amp; ADVOCACY
            </span>
            <span className="w-6 h-[2px] bg-[#b58428]"></span>
          </div>
          <h1 className="font-syne text-2xl sm:text-4xl lg:text-5xl text-[#0b4f52] font-bold tracking-tight mb-3 sm:mb-4">
            บริการทางกฎหมายและการว่าความ
          </h1>
          <p className="font-hanken text-xs sm:text-sm lg:text-base text-[#556059] leading-relaxed">
            บริษัท หงษ์หยก ลอว์ จำกัด ให้บริการวิชาชีพกฎหมายเต็มรูปแบบทั่วราชอาณาจักร 
            ครอบคลุมคดีแพ่ง อาญา ธุรกิจ ทรัพย์สิน มรดก จนถึงการทำคำรับรองเอกสารสากล (Notarial Services Attorney)
            โดยทีมทนายความ
          </p>
        </div>

        {/* ========================================================================= */}
        {/* EXCLUSIVE SPOTLIGHT: ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services Attorney) */}
        {/* ========================================================================= */}
        <section className="mb-12 sm:mb-16 rounded-2xl bg-gradient-to-br from-[#083e40] via-[#0b4f52] to-[#113a37] text-white p-6 sm:p-8 lg:p-12 shadow-[0_16px_40px_rgba(11,79,82,0.18)] border border-[#b58428]/40 relative overflow-hidden">
          {/* Subtle Decorative Background Seal */}
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#efbf6a]/10 blur-3xl pointer-events-none"></div>
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
            <span className="material-symbols-outlined text-[280px] text-white">verified</span>
          </div>

          <div className="relative z-10">
            {/* Spotlight Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6 pb-4 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#efbf6a] text-[#0b4f52] font-hanken text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  บริการพิเศษแนะนำ
                </span>
                <span className="text-xs font-hanken text-[#a2d1b5] hidden sm:inline">
                  ใบอนุญาตรับรองโดยสภาทนายความในพระบรมราชูปถัมภ์
                </span>
              </div>
              <div className="text-right">
                <span className="font-syne text-xs text-[#efbf6a] font-semibold tracking-wider uppercase">
                  Authorized &amp; Certified
                </span>
              </div>
            </div>

            {/* Spotlight Title & Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8">
              <div className="lg:col-span-8">
                <h2 className="font-syne text-xl sm:text-3xl text-white font-bold tracking-tight mb-3">
                  ทนายความผู้ทำคำรับรองเอกสารและลายมือชื่อ
                  <span className="block text-[#efbf6a] text-lg sm:text-2xl mt-1 font-semibold">
                    (Notarial Services Attorney)
                  </span>
                </h2>
                <p className="font-hanken text-xs sm:text-sm text-[#e2ede6] leading-relaxed mb-4">
                  บริการจัดทำคำรับรองความถูกต้องของเอกสาร ลายมือชื่อ นิติกรรมสัญญา และคำแปลทางกฎหมาย
                  โดยทนายความที่ผ่านการอบรมและได้รับใบอนุญาตว่าการทำคำรับรองเอกสารจากสภาทนายความ 
                  เพื่อให้เอกสารมีผลผูกพันตามกฎหมายและสามารถนำไปบังคับใช้หรือยื่นต่อสถานทูต สถานกงสุล 
                  กระทรวงการต่างประเทศ หน่วยงานราชการ และองค์กรธุรกิจในต่างประเทศได้อย่างสมบูรณ์
                </p>

                {/* Scope Highlight Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">draw</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">รับรองลายมือชื่อ (Signature Verification)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองการลงลายมือชื่อจริงต่อหน้าทนายความในสัญญา หนังสือยินยอม นิติกรรม</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">content_copy</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">รับรองสำเนาถูกต้อง (Certified True Copy)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองสำเนาพาสปอร์ต สูติบัตร บัตรประชาชน ทะเบียนบ้าน เอกสารสิทธิ์ที่ดิน</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">translate</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">รับรองคำแปลภาษา (Certified Translation)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองความถูกต้องของคำแปลสัญญา เอกสารบริษัท และเอกสารราชการไทย-อังกฤษ</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">public</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">เอกสารไปต่างประเทศ (Apostille / Overseas)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองเอกสารสำหรับยื่นสถานทูต วีซ่า ศึกษาต่อ และทำธุรกรรมในต่างแดน</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">assignment</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">หนังสือมอบอำนาจ (Power of Attorney - POA)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองการมอบอำนาจของชาวไทยและชาวต่างชาติเพื่อจัดการทรัพย์สินและคดี</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/10">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[20px] shrink-0 mt-0.5">fact_check</span>
                    <div>
                      <h4 className="font-syne text-xs sm:text-sm font-bold text-white">รับรองคำให้การ (Affidavit / Statutory Declarations)</h4>
                      <p className="font-hanken text-[11px] text-[#c2dfd1] mt-0.5">รับรองบันทึกถ้อยคำ คำสาบาน สถานะโสด และฐานะความสามารถทางกฎหมาย</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Action Box */}
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-xl p-5 sm:p-6 border border-white/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-[#efbf6a] text-[22px]">contact_support</span>
                    <h3 className="font-syne text-base font-bold text-white">ขั้นตอนการขอรับบริการ</h3>
                  </div>
                  <ol className="space-y-3 font-hanken text-xs text-[#e2ede6] mb-6">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#efbf6a] text-[#0b4f52] font-bold flex items-center justify-center shrink-0 text-[10px]">1</span>
                      <span>เตรียมเอกสารฉบับจริง พร้อมบัตรประชาชนหรือหนังสือเดินทาง (Passport)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#efbf6a] text-[#0b4f52] font-bold flex items-center justify-center shrink-0 text-[10px]">2</span>
                      <span>ลงลายมือชื่อต่อหน้าทนายความผู้ทำคำรับรองเอกสาร ณ สำนักงาน หรือนัดหมายนอกสถานที่</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#efbf6a] text-[#0b4f52] font-bold flex items-center justify-center shrink-0 text-[10px]">3</span>
                      <span>ทนายความตรวจสอบ ออกตราประทับทางการ พร้อมเลขทะเบียนรับรองสากล</span>
                    </li>
                  </ol>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={() => handleConsultClick(notarialService || practiceAreas[0])}
                    className="w-full py-3 px-4 rounded-lg bg-[#efbf6a] text-[#0b4f52] font-hanken text-sm font-bold hover:bg-[#f3cc7f] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                    <span>นัดหมายรับรองเอกสารด่วน</span>
                  </button>
                  <a
                    href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
                    className="w-full py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-hanken text-xs font-semibold transition-all border border-white/20 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px] text-[#efbf6a]">call</span>
                    <span>โทรสายด่วนรับรองเอกสาร: {contactInfo.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* INTERACTIVE FILTER & SEARCH TOOLBAR */}
        {/* ========================================================================= */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#e5e1d8] shadow-sm mb-8 sm:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {categoryFilters.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl font-hanken text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === tab.id
                      ? 'bg-[#0b4f52] text-white shadow-xs'
                      : 'bg-[#faf8f2] text-[#414943] hover:bg-[#f0ebe0] border border-[#e8e4db]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      selectedCategory === tab.id ? 'bg-[#efbf6a] text-[#0b4f52]' : 'bg-[#e7e4dc] text-[#556059]'
                    }`}
                  >
                    {tab.id === 'all' ? practiceAreas.length : tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Keyword Search Input */}
            <div className="relative min-w-[260px] sm:min-w-[320px]">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717973] text-[20px]">
                search
              </span>
              <input
                type="text"
                placeholder="ค้นหาบริการ เช่น เช็ค, มรดก, ลิขสิทธิ์..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#faf8f2] border border-[#d6dfd9] font-hanken text-xs sm:text-sm text-[#1b1c19] focus:outline-none focus:border-[#0b4f52] focus:bg-white transition-all placeholder:text-[#9aa29c]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Search Results Summary */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="font-hanken text-xs sm:text-sm text-[#717973]">
            แสดงผลบริการกฎหมาย <strong className="text-[#0b4f52] font-semibold">{filteredServices.length}</strong> รายการ
            {searchQuery && <span> สำหรับคำค้นหา <span className="text-[#b58428] font-bold">"{searchQuery}"</span></span>}
          </p>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-xs font-hanken text-[#0b4f52] hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">refresh</span>
              ล้างการค้นหา
            </button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* ALL 17 LEGAL SERVICES GRID */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-14">
          {filteredServices.map((service, index) => {
            const isExpanded = expandedServiceId === service.id;
            return (
              <div
                key={service.id}
                className={`group flex flex-col justify-between bg-white rounded-2xl border transition-all duration-300 shadow-xs hover:shadow-lg overflow-hidden ${
                  service.isFeatured
                    ? 'border-[#b58428]/60 hover:border-[#b58428] ring-1 ring-[#b58428]/20'
                    : 'border-[#e7e4dc] hover:border-[#0b4f52]/40'
                }`}
              >
                {/* Top Card Content */}
                <div className="p-6">
                  {/* Category Tag & Service Number */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md bg-[#0b4f52]/10 text-[#0b4f52] font-hanken text-[11px] font-bold tracking-wider uppercase">
                      {service.categoryTag}
                    </span>
                    <span className="font-syne text-xs font-bold text-[#b58428]">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#0b4f52]/10 group-hover:bg-[#0b4f52] flex items-center justify-center shrink-0 transition-colors shadow-xs">
                      <span className="material-symbols-outlined text-[#0b4f52] group-hover:text-[#efbf6a] text-[26px] transition-colors">
                        {service.iconName || 'gavel'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-syne text-base sm:text-lg font-bold text-[#0b4f52] group-hover:text-[#b58428] transition-colors leading-snug">
                        {service.title}
                      </h3>
                      <p className="font-hanken text-xs text-[#717973] font-medium mt-0.5">
                        {service.titleEn}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-hanken text-xs sm:text-sm text-[#556059] leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Expandable Key Details Scope */}
                  {service.details && service.details.length > 0 && (
                    <div className="pt-3 border-t border-[#f2efe7]">
                      <button
                        type="button"
                        onClick={() => setExpandedServiceId(isExpanded ? null : service.id)}
                        className="flex items-center justify-between w-full text-left font-hanken text-xs font-bold text-[#0b4f52] hover:text-[#b58428] transition-colors py-1 cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[15px]">list_alt</span>
                          ขอบเขตและขั้นตอนการดำเนินงาน ({service.details.length})
                        </span>
                        <span className="material-symbols-outlined text-sm transition-transform duration-200">
                          {isExpanded ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>

                      {isExpanded && (
                        <ul className="mt-2.5 space-y-1.5 font-hanken text-xs text-[#414943] bg-[#faf8f2] p-3 rounded-lg border border-[#e7e4dc] animate-fade-in">
                          {service.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <span className="material-symbols-outlined text-[#b58428] text-[14px] shrink-0 mt-0.5">check_circle</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Typical Cases Tags */}
                  {service.cases && service.cases.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {service.cases.map((c, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded-md bg-[#f4f1e9] text-[#556059] font-hanken text-[10px] font-medium"
                        >
                          #{c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Card Actions */}
                <div className="px-6 py-4 bg-[#faf8f2] border-t border-[#f0ece3] flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleConsultClick(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-hanken font-bold text-[#0b4f52] group-hover:text-[#b58428] transition-colors cursor-pointer"
                  >
                    <span>ปรึกษาทนายความคดีนี้</span>
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>

                  <a
                    href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
                    title="โทรด่วน"
                    className="w-8 h-8 rounded-full bg-white border border-[#d6dfd9] text-[#0b4f52] hover:bg-[#0b4f52] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                  >
                    <span className="material-symbols-outlined text-[16px]">call</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state if search returned 0 items */}
        {filteredServices.length === 0 && (
          <div className="bg-white p-12 rounded-2xl border border-[#e5e1d8] text-center my-8 shadow-sm">
            <span className="material-symbols-outlined text-[#717973] text-[48px] mb-3">search_off</span>
            <h3 className="font-syne text-lg font-bold text-[#0b4f52] mb-1">ไม่พบบริการที่ตรงกับคำค้นหา</h3>
            <p className="font-hanken text-xs sm:text-sm text-[#717973] mb-4">
              ลองเปลี่ยนคำค้นหา หรือคลิกเพื่อดูบริการทั้งหมดของสำนักกฎหมาย
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2 rounded-lg bg-[#0b4f52] text-white font-hanken text-xs font-semibold cursor-pointer hover:bg-[#083e40]"
            >
              ดูบริการทั้งหมด
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* BOTTOM FAST-TRACK DIRECT CONSULTATION PROMPT */}
        {/* ========================================================================= */}
        <div className="rounded-2xl bg-white p-6 sm:p-10 border border-[#e2ded5] shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-[#b58428]"></span>
              <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-bold">
                CONFIDENTIAL LEGAL COUNSEL
              </span>
            </div>
            <h3 className="font-syne text-xl sm:text-2xl font-bold text-[#0b4f52] mb-2">
              ต้องการปรึกษาคดีความหรือส่งเอกสารให้ทนายความตรวจสอบ?
            </h3>
            <p className="font-hanken text-xs sm:text-sm text-[#556059] leading-relaxed">
              ทีมทนายความพร้อมรับฟังข้อเท็จจริง ประเมินแนวทางสู้คดี และให้คำแนะนำทางกฎหมายอย่างตรงไปตรงมา
              รักษาความลับสูงสุดตามมาตรฐานจรรยาบรรณวิชาชีพ
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0b4f52] text-white font-hanken text-sm font-semibold hover:bg-[#083e40] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">mail</span>
              <span>ส่งข้อมูลปรึกษาคดีความ</span>
            </button>

            <a
              href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#faf8f2] border border-[#d6dfd9] text-[#0b4f52] font-hanken text-sm font-semibold hover:border-[#b58428] hover:text-[#b58428] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>{contactInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
