import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { PublicPageTab } from '../../types';

interface HeaderProps {
  onOpenConsultation?: () => void;
  onOpenAdminLogin?: () => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenConsultation,
  onOpenAdminLogin,
  onOpenAdmin
}) => {
  const { activeTab, setActiveTab } = useLawApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAdminTrigger = () => {
    if (onOpenAdminLogin) onOpenAdminLogin();
    else if (onOpenAdmin) onOpenAdmin();
  };

  const handleNav = (tab: PublicPageTab, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#faf8f2]/95 backdrop-blur-md border-b border-[#e5e1d8] shadow-xs">
      <div className="h-16 sm:h-20 max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-12 flex items-center justify-between gap-2">
        {/* Brand Identity */}
        <a
          href="#"
          onClick={(e) => handleNav('home', e)}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0"
          title="HONGYOK LAW CO., LTD."
        >
          <img
            alt="HONGYOK LAW Swan Emblem"
            className="h-8 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBmZNpyU-2IelUVtHUQmBEx0kBo6udL_NmATowTuLYqqYdJr0Rq1Sd09G3R2rGjBfrIgQV6CkYdWmMygVW4b6ZjU4uP4mDfDtIF6lMTHhp3v8RmIh7vyzWPhKcVj2ZGOslaRh7U90CHA2-stBz2_I7GySrUt4OVanrMckoBdrwd7-D-lu7PWZGwOPsW_D71O-uibGv7ta4G3_m-_1lEEZHugbTW2TsbjgGvNU_WsRMZgbvQNrT6TQOLVQHVFmoWRX1Skw"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-syne text-xs sm:text-lg lg:text-xl font-bold tracking-tight text-[#0b4f52] leading-tight truncate">
              HONGYOK LAW <span className="text-[#b58428] font-normal">CO., LTD.</span>
            </span>
            <span className="font-hanken text-[8px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest text-[#b58428] font-semibold mt-0.5 truncate">
              Advocates &amp; Legal Counsel
            </span>
          </div>
        </a>

        {/* Desktop & Tablet Navigation Menu */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 shrink-0">
          <a
            href="#home"
            onClick={(e) => handleNav('home', e)}
            className={`font-hanken text-sm font-semibold transition-colors relative py-1 ${
              activeTab === 'home'
                ? 'text-[#b58428] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#b58428]'
                : 'text-[#414943] hover:text-[#0b4f52]'
            }`}
          >
            หน้าแรก
          </a>
          <a
            href="#services"
            onClick={(e) => handleNav('services', e)}
            className={`font-hanken text-sm font-semibold transition-colors relative py-1 ${
              activeTab === 'services'
                ? 'text-[#b58428] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#b58428]'
                : 'text-[#414943] hover:text-[#0b4f52]'
            }`}
          >
            บริการของเรา
          </a>
          <a
            href="#organization"
            onClick={(e) => handleNav('organization-chart', e)}
            className={`font-hanken text-sm font-semibold transition-colors relative py-1 ${
              activeTab === 'organization-chart'
                ? 'text-[#b58428] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#b58428]'
                : 'text-[#414943] hover:text-[#0b4f52]'
            }`}
          >
            โครงสร้างองค์กร
          </a>
          <a
            href="#articles"
            onClick={(e) => handleNav('articles', e)}
            className={`font-hanken text-sm font-semibold transition-colors relative py-1 ${
              activeTab === 'articles' || activeTab === 'article-detail'
                ? 'text-[#b58428] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#b58428]'
                : 'text-[#414943] hover:text-[#0b4f52]'
            }`}
          >
            บทความ
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNav('contact', e)}
            className={`font-hanken text-sm font-semibold transition-colors relative py-1 ${
              activeTab === 'contact'
                ? 'text-[#b58428] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#b58428]'
                : 'text-[#414943] hover:text-[#0b4f52]'
            }`}
          >
            ติดต่อเรา
          </a>
        </nav>

        {/* Right Actions: CTA, Admin Trigger, & Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Consultation CTA button */}
          <button
            onClick={() => {
              if (onOpenConsultation) {
                onOpenConsultation();
              } else {
                handleNav('contact');
              }
            }}
            className="inline-flex items-center justify-center gap-1 sm:gap-2 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-lg bg-[#0b4f52] text-white font-hanken text-xs sm:text-sm font-semibold shadow-xs hover:bg-[#083e40] hover:shadow-sm transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] sm:text-[18px] text-[#e8b965]">gavel</span>
            <span className="hidden xs:inline whitespace-nowrap">ปรึกษาทนายความ</span>
            <span className="xs:hidden whitespace-nowrap">ปรึกษา</span>
          </button>

          {/* Admin Portal Button */}
          <button
            onClick={handleAdminTrigger}
            title="เข้าสู่ระบบผู้ดูแลระบบ (Admin CMS Portal)"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0b4f52]/10 hover:bg-[#0b4f52] text-[#0b4f52] hover:text-white border border-[#0b4f52]/20 flex items-center justify-center transition-all cursor-pointer shadow-xs shrink-0"
            type="button"
          >
            <span className="material-symbols-outlined text-[17px] sm:text-[20px]">person</span>
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#d6dfd9] flex items-center justify-center text-[#0b4f52] hover:bg-[#eae6dc] transition-colors shrink-0"
            aria-label="สลับเมนูนำทาง"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[24px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#e5e1d8] bg-[#faf8f2] px-6 py-5 shadow-lg space-y-3 animate-fade-in">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => handleNav('home')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-hanken font-semibold text-left transition-colors ${
                activeTab === 'home'
                  ? 'bg-[#0b4f52] text-white'
                  : 'text-[#1b1c19] hover:bg-[#eae6dc]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              <span>หน้าแรก</span>
            </button>

            <button
              onClick={() => handleNav('services')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-hanken font-semibold text-left transition-colors ${
                activeTab === 'services'
                  ? 'bg-[#0b4f52] text-white'
                  : 'text-[#1b1c19] hover:bg-[#eae6dc]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">gavel</span>
              <span>บริการของเรา</span>
            </button>

            <button
              onClick={() => handleNav('organization-chart')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-hanken font-semibold text-left transition-colors ${
                activeTab === 'organization-chart'
                  ? 'bg-[#0b4f52] text-white'
                  : 'text-[#1b1c19] hover:bg-[#eae6dc]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">account_tree</span>
              <span>โครงสร้างองค์กร</span>
            </button>

            <button
              onClick={() => handleNav('articles')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-hanken font-semibold text-left transition-colors ${
                activeTab === 'articles' || activeTab === 'article-detail'
                  ? 'bg-[#0b4f52] text-white'
                  : 'text-[#1b1c19] hover:bg-[#eae6dc]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">article</span>
              <span>บทความและสาระน่ารู้</span>
            </button>

            <button
              onClick={() => handleNav('contact')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-hanken font-semibold text-left transition-colors ${
                activeTab === 'contact'
                  ? 'bg-[#0b4f52] text-white'
                  : 'text-[#1b1c19] hover:bg-[#eae6dc]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">mail</span>
              <span>ติดต่อเรา</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#e5e1d8] flex items-center justify-between">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleAdminTrigger();
              }}
              className="flex items-center gap-2 text-xs font-hanken font-semibold text-[#0b4f52] hover:underline"
            >
              <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
              <span>ระบบหลังบ้าน (Admin CMS)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
