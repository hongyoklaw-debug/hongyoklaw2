import React from 'react';
import { useLawApp } from '../../context/LawAppContext';

export const OrganizationChartPage: React.FC = () => {
  const { orgMembers, setActiveTab } = useLawApp();

  const md = orgMembers.find(m => m.department === 'executive') || orgMembers[0];

  // Litigation Branch
  const litigationMembers = orgMembers.filter(m => m.department === 'litigation');
  const litigationHead = litigationMembers.find(m => m.role.toLowerCase().includes('head') || m.roleTh.includes('หัวหน้า') || m.badge === 'Partner' || m.id === 'head-litigation') || litigationMembers[0];
  const litigationStaff = litigationMembers.filter(m => m.id !== litigationHead?.id);

  // Corporate Branch
  const corporateMembers = orgMembers.filter(m => m.department === 'corporate');
  const corporateHead = corporateMembers.find(m => m.role.toLowerCase().includes('head') || m.roleTh.includes('หัวหน้า') || m.badge === 'Partner' || m.id === 'head-corporate') || corporateMembers[0];
  const corporateStaff = corporateMembers.filter(m => m.id !== corporateHead?.id);

  // Labor Branch
  const laborMembers = orgMembers.filter(m => m.department === 'labor');
  const laborHead = laborMembers.find(m => m.role.toLowerCase().includes('head') || m.roleTh.includes('หัวหน้า') || m.badge === 'Partner' || m.id === 'head-labor') || laborMembers[0];
  const laborStaff = laborMembers.filter(m => m.id !== laborHead?.id);

  return (
    <div className="w-full bg-[#faf8f2] min-h-screen py-6 sm:py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-hanken text-[#717973] mb-4 sm:mb-6 overflow-hidden">
          <button onClick={() => setActiveTab('home')} className="hover:text-[#0b4f52] transition-colors shrink-0">
            หน้าแรก
          </button>
          <span className="material-symbols-outlined text-[14px] shrink-0">chevron_right</span>
          <span className="text-[#0b4f52] font-semibold truncate">โครงสร้างและคณะผู้บริหาร</span>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="w-6 h-[2px] bg-[#b58428]"></span>
            <span className="font-hanken text-xs text-[#b58428] uppercase tracking-widest font-semibold">
              EXECUTIVE HIERARCHY &amp; GOVERNANCE
            </span>
            <span className="w-6 h-[2px] bg-[#b58428]"></span>
          </div>
          <h1 className="font-syne text-2xl sm:text-4xl lg:text-5xl text-[#0b4f52] font-bold tracking-tight mb-3 sm:mb-4">
            โครงสร้างองค์กรและการบริหารงาน
          </h1>
          <p className="font-hanken text-xs sm:text-sm lg:text-base text-[#556059] leading-relaxed">
            สถาบันกฎหมาย HONGYOK LAW บริหารงานภายใต้การกำกับดูแลของคณะกรรมการบริหารและทนายความหุ้นส่วนผู้จัดการ โดยแบ่งโครงสร้างสายงานอย่างเป็นระบบ เพื่อประสิทธิภาพสูงสุดในการพิทักษ์สิทธิของลูกความ
          </p>
        </div>

        {/* 4 Pillar Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-16">
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-sm flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[#0b4f52] text-[24px] sm:text-[28px] mb-1.5 sm:mb-2">account_balance</span>
            <span className="font-hanken text-[11px] sm:text-xs text-[#717973] uppercase tracking-wider font-semibold">ผู้นำสูงสุด</span>
            <span className="font-syne text-xs sm:text-sm text-[#0b4f52] font-bold mt-1">กรรมการบริหาร 1 ท่าน</span>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-sm flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[#b58428] text-[24px] sm:text-[28px] mb-1.5 sm:mb-2">groups</span>
            <span className="font-hanken text-[11px] sm:text-xs text-[#717973] uppercase tracking-wider font-semibold">ฝ่ายกำกับนโยบาย</span>
            <span className="font-syne text-xs sm:text-sm text-[#0b4f52] font-bold mt-1">หัวหน้าสายงาน 3 ท่าน</span>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-sm flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[#2c676a] text-[24px] sm:text-[28px] mb-1.5 sm:mb-2">gavel</span>
            <span className="font-hanken text-[11px] sm:text-xs text-[#717973] uppercase tracking-wider font-semibold">ทีมคดีและที่ปรึกษา</span>
            <span className="font-syne text-xs sm:text-sm text-[#0b4f52] font-bold mt-1">ทนายประจำการ 15+ ท่าน</span>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-sm flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[#717973] text-[24px] sm:text-[28px] mb-1.5 sm:mb-2">military_tech</span>
            <span className="font-hanken text-[11px] sm:text-xs text-[#717973] uppercase tracking-wider font-semibold">ผู้ทรงคุณวุฒิ</span>
            <span className="font-syne text-xs sm:text-sm text-[#0b4f52] font-bold mt-1">ที่ปรึกษากิตติมศักดิ์ 5 ท่าน</span>
          </div>
        </div>

        {/* ORGANIZATIONAL HIERARCHY TREE CHART */}
        {/* MOBILE VIEW (< md): Responsive Vertical Flow */}
        <div className="block md:hidden space-y-6">
          {/* Level 1: MD Mobile Card */}
          <div className="w-full bg-white rounded-2xl p-5 border-2 border-[#b58428] shadow-[0_8px_24px_rgba(181,132,40,0.12)] flex flex-col items-center text-center relative">
            <div className="bg-[#b58428] text-white px-3.5 py-0.5 rounded-full font-hanken text-[10px] font-bold tracking-wider uppercase mb-3 shadow-xs">
              Managing Director
            </div>
            <div className="relative mb-3">
              {md?.avatar ? (
                <img
                  alt={md?.name}
                  src={md.avatar}
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#b58428] shadow-md"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-[#b58428]/15 border-2 border-[#b58428] text-[#b58428] flex items-center justify-center font-syne font-bold text-xl shadow-md">
                  {md?.initials || md?.name?.slice(0, 2) || 'MD'}
                </div>
              )}
              <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#0b4f52] text-white flex items-center justify-center text-[10px]">
                <span className="material-symbols-outlined text-[12px]">shield</span>
              </div>
            </div>
            <h3 className="font-syne text-base text-[#0b4f52] font-bold mb-0.5">{md?.name}</h3>
            <p className="font-hanken text-xs text-[#b58428] font-semibold mb-1">{md?.roleTh}</p>
            <p className="font-hanken text-[11px] text-[#717973] mb-3">{md?.degree}</p>
            <div className="w-full pt-2 border-t border-[#f0eee8] flex items-center justify-between text-[10px] font-hanken text-[#556059]">
              <span>ขึ้นตรงต่อ: คณะกรรมการบริหาร</span>
              <span className="text-[#0b4f52] font-semibold">ประสบการณ์ 25+ ปี</span>
            </div>
          </div>

          {/* Central Down Indicator */}
          <div className="flex flex-col items-center justify-center py-1">
            <div className="w-0.5 h-6 bg-[#b58428]/60"></div>
            <div className="w-2 h-2 rotate-45 bg-[#b58428] -mt-1"></div>
          </div>

          {/* Branch 1 Mobile */}
          <div className="bg-white rounded-xl p-4 border border-[#e7e4dc] shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#f2efe7] mb-3">
              {litigationHead?.avatar ? (
                <img
                  alt={litigationHead?.name}
                  src={litigationHead.avatar}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#0b4f52] shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#0b4f52]/10 border-2 border-[#0b4f52] text-[#0b4f52] flex items-center justify-center font-syne font-bold text-sm shrink-0">
                  {litigationHead?.initials || 'LT'}
                </div>
              )}
              <div className="overflow-hidden">
                <span className="font-hanken text-[10px] text-[#0b4f52] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#0b4f52]/10 rounded inline-block mb-1">
                  สายงานคดีและระงับข้อพิพาท
                </span>
                <h4 className="font-syne text-sm text-[#0b4f52] font-bold truncate">{litigationHead?.name}</h4>
                <p className="font-hanken text-xs text-[#b58428] font-medium">{litigationHead?.roleTh}</p>
              </div>
            </div>
            {litigationStaff.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-hanken text-[#717973] uppercase tracking-wider block">คณะทำงานประจำสายงาน</span>
                {litigationStaff.map(staff => (
                  <div key={staff.id} className="p-2.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center font-bold text-[11px] shrink-0">
                      {staff.initials}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                      <p className="font-hanken text-[10px] text-[#717973] truncate">{staff.roleTh}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Branch 2 Mobile */}
          <div className="bg-white rounded-xl p-4 border border-[#e7e4dc] shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#f2efe7] mb-3">
              {corporateHead?.avatar ? (
                <img
                  alt={corporateHead?.name}
                  src={corporateHead.avatar}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#b58428] shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#b58428]/15 border-2 border-[#b58428] text-[#b58428] flex items-center justify-center font-syne font-bold text-sm shrink-0">
                  {corporateHead?.initials || 'CP'}
                </div>
              )}
              <div className="overflow-hidden">
                <span className="font-hanken text-[10px] text-[#b58428] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#b58428]/10 rounded inline-block mb-1">
                  สายงานที่ปรึกษากฎหมายองค์กรและธุรกิจ
                </span>
                <h4 className="font-syne text-sm text-[#0b4f52] font-bold truncate">{corporateHead?.name}</h4>
                <p className="font-hanken text-xs text-[#b58428] font-medium">{corporateHead?.roleTh}</p>
              </div>
            </div>
            {corporateStaff.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-hanken text-[#717973] uppercase tracking-wider block">คณะทำงานประจำสายงาน</span>
                {corporateStaff.map(staff => (
                  <div key={staff.id} className="p-2.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#b58428]/15 text-[#b58428] flex items-center justify-center font-bold text-[11px] shrink-0">
                      {staff.initials}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                      <p className="font-hanken text-[10px] text-[#717973] truncate">{staff.roleTh}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Branch 3 Mobile */}
          <div className="bg-white rounded-xl p-4 border border-[#e7e4dc] shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#f2efe7] mb-3">
              {laborHead?.avatar ? (
                <img
                  alt={laborHead?.name}
                  src={laborHead.avatar}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#2c676a] shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#2c676a]/15 border-2 border-[#2c676a] text-[#2c676a] flex items-center justify-center font-syne font-bold text-sm shrink-0">
                  {laborHead?.initials || 'LB'}
                </div>
              )}
              <div className="overflow-hidden">
                <span className="font-hanken text-[10px] text-[#2c676a] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#2c676a]/10 rounded inline-block mb-1">
                  สายงานกฎหมายแรงงาน ครอบครัว และมรดก
                </span>
                <h4 className="font-syne text-sm text-[#0b4f52] font-bold truncate">{laborHead?.name}</h4>
                <p className="font-hanken text-xs text-[#b58428] font-medium">{laborHead?.roleTh}</p>
              </div>
            </div>
            {laborStaff.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-hanken text-[#717973] uppercase tracking-wider block">คณะทำงานประจำสายงาน</span>
                {laborStaff.map(staff => (
                  <div key={staff.id} className="p-2.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#2c676a]/15 text-[#2c676a] flex items-center justify-center font-bold text-[11px] shrink-0">
                      {staff.initials}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                      <p className="font-hanken text-[10px] text-[#717973] truncate">{staff.roleTh}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP & TABLET VIEW (md+): Traditional Tree Chart */}
        <div className="hidden md:block relative w-full overflow-x-auto py-8">
          <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
            {/* LEVEL 1: MANAGING DIRECTOR (Apex) */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-full max-w-[360px] bg-white rounded-2xl p-6 border-2 border-[#b58428] shadow-[0_10px_30px_rgba(181,132,40,0.15)] flex flex-col items-center text-center relative">
                <div className="absolute -top-3.5 bg-[#b58428] text-white px-4 py-0.5 rounded-full font-hanken text-[11px] font-bold tracking-wider uppercase shadow-xs">
                  Managing Director
                </div>
                <div className="relative mb-3 mt-1">
                  {md?.avatar ? (
                    <img
                      alt={md?.name}
                      src={md.avatar}
                      className="w-24 h-24 rounded-full object-cover border-3 border-[#b58428] shadow-md"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-[#b58428]/15 border-3 border-[#b58428] text-[#b58428] flex items-center justify-center font-syne font-bold text-2xl shadow-md">
                      {md?.initials || md?.name?.slice(0, 2) || 'MD'}
                    </div>
                  )}
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#0b4f52] text-white flex items-center justify-center text-[12px]">
                    <span className="material-symbols-outlined text-[14px]">shield</span>
                  </div>
                </div>
                <h3 className="font-syne text-lg text-[#0b4f52] font-bold mb-0.5">{md?.name}</h3>
                <p className="font-hanken text-xs text-[#b58428] font-semibold mb-1">{md?.roleTh}</p>
                <p className="font-hanken text-[11px] text-[#717973] mb-3">{md?.degree}</p>
                <div className="w-full pt-2 border-t border-[#f0eee8] flex items-center justify-between text-[11px] font-hanken text-[#556059]">
                  <span>ขึ้นตรงต่อ: คณะกรรมการบริหาร</span>
                  <span className="text-[#0b4f52] font-semibold">ประสบการณ์ 25+ ปี</span>
                </div>
              </div>

              {/* Vertical Trunk Connector Line */}
              <div className="w-[2px] h-12 bg-[#b58428]"></div>
            </div>

            {/* HORIZONTAL CONNECTOR BUS */}
            <div className="relative w-[82%] max-w-[960px] h-[2px] bg-[#b58428]/70">
              {/* Left Branch Drop Connector */}
              <div className="absolute left-0 top-0 w-[2px] h-10 bg-[#b58428]/70"></div>
              {/* Middle Branch Drop Connector */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-10 bg-[#b58428]/70"></div>
              {/* Right Branch Drop Connector */}
              <div className="absolute right-0 top-0 w-[2px] h-10 bg-[#b58428]/70"></div>
            </div>

            {/* LEVEL 2: THREE DEPARTMENT PRACTICE PILLARS */}
            <div className="w-full grid grid-cols-3 gap-6 pt-10">
              {/* Branch 1: Litigation & Dispute Resolution */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-white rounded-xl p-5 border border-[#e7e4dc] hover:border-[#0b4f52] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <span className="font-hanken text-[11px] text-[#0b4f52] font-bold uppercase tracking-wider mb-2 px-2.5 py-0.5 bg-[#0b4f52]/10 rounded">
                    สายงานคดีและระงับข้อพิพาท
                  </span>
                  {litigationHead?.avatar ? (
                    <img
                      alt={litigationHead?.name}
                      src={litigationHead.avatar}
                      className="w-18 h-18 rounded-full object-cover border-2 border-[#0b4f52] mb-2 shadow-xs"
                    />
                  ) : (
                    <div className="w-18 h-18 rounded-full bg-[#0b4f52]/10 border-2 border-[#0b4f52] text-[#0b4f52] flex items-center justify-center font-syne font-bold text-lg mb-2 shadow-xs">
                      {litigationHead?.initials || litigationHead?.name?.slice(0, 2) || 'LT'}
                    </div>
                  )}
                  <h4 className="font-syne text-sm text-[#0b4f52] font-bold">{litigationHead?.name}</h4>
                  <p className="font-hanken text-xs text-[#b58428] font-medium">{litigationHead?.roleTh}</p>
                  <p className="font-hanken text-[11px] text-[#717973] mt-1">{litigationHead?.degree}</p>
                </div>

                {/* Sub-staff list under Litigation */}
                <div className="w-[2px] h-6 bg-[#d6dfd9]"></div>
                <div className="w-full space-y-2.5">
                  {litigationStaff.map(staff => (
                    <div
                      key={staff.id}
                      className="w-full p-3 rounded-lg bg-white border border-[#e7e4dc] flex items-center gap-3 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center font-bold text-xs shrink-0">
                        {staff.initials}
                      </div>
                      <div className="text-left overflow-hidden">
                        <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                        <p className="font-hanken text-[11px] text-[#717973] truncate">{staff.roleTh}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branch 2: Corporate & M&A */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-white rounded-xl p-5 border border-[#e7e4dc] hover:border-[#b58428] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <span className="font-hanken text-[11px] text-[#b58428] font-bold uppercase tracking-wider mb-2 px-2.5 py-0.5 bg-[#b58428]/10 rounded">
                    สายงานที่ปรึกษากฎหมายองค์กรและธุรกิจ
                  </span>
                  {corporateHead?.avatar ? (
                    <img
                      alt={corporateHead?.name}
                      src={corporateHead.avatar}
                      className="w-18 h-18 rounded-full object-cover border-2 border-[#b58428] mb-2 shadow-xs"
                    />
                  ) : (
                    <div className="w-18 h-18 rounded-full bg-[#b58428]/15 border-2 border-[#b58428] text-[#b58428] flex items-center justify-center font-syne font-bold text-lg mb-2 shadow-xs">
                      {corporateHead?.initials || corporateHead?.name?.slice(0, 2) || 'CP'}
                    </div>
                  )}
                  <h4 className="font-syne text-sm text-[#0b4f52] font-bold">{corporateHead?.name}</h4>
                  <p className="font-hanken text-xs text-[#b58428] font-medium">{corporateHead?.roleTh}</p>
                  <p className="font-hanken text-[11px] text-[#717973] mt-1">{corporateHead?.degree}</p>
                </div>

                {/* Sub-staff list under Corporate */}
                <div className="w-[2px] h-6 bg-[#d6dfd9]"></div>
                <div className="w-full space-y-2.5">
                  {corporateStaff.map(staff => (
                    <div
                      key={staff.id}
                      className="w-full p-3 rounded-lg bg-white border border-[#e7e4dc] flex items-center gap-3 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#b58428]/15 text-[#b58428] flex items-center justify-center font-bold text-xs shrink-0">
                        {staff.initials}
                      </div>
                      <div className="text-left overflow-hidden">
                        <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                        <p className="font-hanken text-[11px] text-[#717973] truncate">{staff.roleTh}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branch 3: Labor, Family & Estate */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-white rounded-xl p-5 border border-[#e7e4dc] hover:border-[#2c676a] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <span className="font-hanken text-[11px] text-[#2c676a] font-bold uppercase tracking-wider mb-2 px-2.5 py-0.5 bg-[#2c676a]/10 rounded">
                    สายงานกฎหมายแรงงาน ครอบครัว และมรดก
                  </span>
                  {laborHead?.avatar ? (
                    <img
                      alt={laborHead?.name}
                      src={laborHead.avatar}
                      className="w-18 h-18 rounded-full object-cover border-2 border-[#2c676a] mb-2 shadow-xs"
                    />
                  ) : (
                    <div className="w-18 h-18 rounded-full bg-[#2c676a]/15 border-2 border-[#2c676a] text-[#2c676a] flex items-center justify-center font-syne font-bold text-lg mb-2 shadow-xs">
                      {laborHead?.initials || laborHead?.name?.slice(0, 2) || 'LB'}
                    </div>
                  )}
                  <h4 className="font-syne text-sm text-[#0b4f52] font-bold">{laborHead?.name}</h4>
                  <p className="font-hanken text-xs text-[#b58428] font-medium">{laborHead?.roleTh}</p>
                  <p className="font-hanken text-[11px] text-[#717973] mt-1">{laborHead?.degree}</p>
                </div>

                {/* Sub-staff list under Labor */}
                <div className="w-[2px] h-6 bg-[#d6dfd9]"></div>
                <div className="w-full space-y-2.5">
                  {laborStaff.map(staff => (
                    <div
                      key={staff.id}
                      className="w-full p-3 rounded-lg bg-white border border-[#e7e4dc] flex items-center gap-3 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#2c676a]/15 text-[#2c676a] flex items-center justify-center font-bold text-xs shrink-0">
                        {staff.initials}
                      </div>
                      <div className="text-left overflow-hidden">
                        <p className="font-hanken text-xs font-semibold text-[#0b4f52] truncate">{staff.name}</p>
                        <p className="font-hanken text-[11px] text-[#717973] truncate">{staff.roleTh}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OPERATIONAL GOVERNANCE FRAMEWORK */}
        <div className="mt-12 sm:mt-20 pt-10 sm:pt-16 border-t border-[#e7e4dc]">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h3 className="font-syne text-xl sm:text-2xl text-[#0b4f52] font-bold mb-2">
              หลักธรรมาภิบาลและการปฏิบัติหน้าที่ทางกฎหมาย
            </h3>
            <p className="font-hanken text-xs sm:text-sm text-[#556059]">
              ทุกกระบวนการว่าความและการให้คำปรึกษาดำเนินอยู่ภายใต้ 3 เสาหลักจริยธรรมวิชาชีพชั้นสูง
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 bg-white rounded-xl border border-[#e7e4dc] shadow-sm">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center mb-3 sm:mb-4">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">vpn_key</span>
              </div>
              <h4 className="font-syne text-sm sm:text-base text-[#0b4f52] font-bold mb-1.5 sm:mb-2">
                การรักษาความลับชั้นสูงสุด (Maximum Confidentiality)
              </h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                ข้อมูลทุกข้อเท็จจริงและเอกสารหลักฐานของลูกความได้รับความคุ้มครองภายใต้เอกสิทธิ์การรักษาความลับแห่งวิชาชีพทนายความ (Legal Professional Privilege) และมาตรฐาน NDA สากล
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white rounded-xl border border-[#e7e4dc] shadow-sm">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#b58428]/15 text-[#b58428] flex items-center justify-center mb-3 sm:mb-4">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">emergency</span>
              </div>
              <h4 className="font-syne text-sm sm:text-base text-[#0b4f52] font-bold mb-1.5 sm:mb-2">
                การตอบสนองเร่งด่วน 24 ชม. (Rapid Response Unit)
              </h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                ทีมปฏิบัติการฉุกเฉินพร้อมเข้าพิทักษ์สิทธิ์ทันทีในคดีความที่มีความเร่งด่วน การไต่สวนคำร้องขอคุ้มครองชั่วคราวฉุกเฉิน หรือการสืบทรัพย์ยึดอายัดทรัพย์สินก่อนถูกถ่ายโอน
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white rounded-xl border border-[#e7e4dc] shadow-sm">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#2c676a]/15 text-[#2c676a] flex items-center justify-center mb-3 sm:mb-4">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">verified_user</span>
              </div>
              <h4 className="font-syne text-sm sm:text-base text-[#0b4f52] font-bold mb-1.5 sm:mb-2">
                การตรวจสอบคดีคู่ขนาน (Double Review Protocol)
              </h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                เอกสารร่างคำฟ้อง คำให้การ สัญญาธุรกิจ และยุทธศาสตร์การว่าความทุกฉบับ ต้องผ่านการตรวจทานร่วมกันระหว่าง Senior Associate และ Partner ผู้รับผิดชอบเสมอ
              </p>
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="mt-10 sm:mt-16 p-6 sm:p-8 rounded-2xl bg-[#0b4f52] text-white flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 shadow-xl text-center md:text-left">
          <div>
            <h4 className="font-syne text-lg sm:text-xl font-bold mb-1">ต้องการนัดหมายประชุมปรึกษากับคณะผู้บริหารหรือ Partner?</h4>
            <p className="font-hanken text-xs text-[#a2d1b5]">
              ติดต่อฝ่ายเลขานุการสำนักเพื่อยืนยันกำหนดการประชุม ณ สำนักงาน หรือผ่านระบบ Virtual Conference
            </p>
          </div>
          <button
            onClick={() => {
              setActiveTab('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full md:w-auto px-6 py-3 rounded-lg bg-[#e8b965] hover:bg-[#d4a34b] text-[#051f14] font-hanken font-bold text-sm shadow-md transition-colors shrink-0 cursor-pointer"
          >
            นัดหมายเวลาเข้าพบ
          </button>
        </div>
      </div>
    </div>
  );
};
