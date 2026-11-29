import React from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { PublicPageTab } from '../../types';

interface FooterProps {
  onOpenAdminLogin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminLogin }) => {
  const { setActiveTab, contactInfo } = useLawApp();

  const handleNav = (tab: PublicPageTab, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#051f14] text-white mt-auto border-t border-[#0b3a26] shadow-[0_-1px_16px_rgba(0,0,0,0.35)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Col 1: Firm Overview */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                alt="HONGYOK LAW Swan White"
                className="h-9 w-auto object-contain brightness-125"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq-MTAnrmlUVb39IGRJajkUfX2UOV68rBjts340NBYwGfDif85N8WD-Dh41A3_TmSxUVJ2w57uiYrMNae7FGub7_NZl9EnstQ-yeUyyVfabWgiKS5NWpqXKNzBn8hCJEUxDOzBBxbIxjL_lkpjesJfo4G314coI5MrZFZng8AtDtgby_5zDgCax0X-LttaC_6V2nd5rd4va3LLo7-fJyaRLFOdEI_cpqfoFIV-yrZN3TbFbWp7nKJHMiDTy7-mucFb6Cc"
              />
              <span className="font-syne text-xl text-white font-bold tracking-tight">HONGYOK LAW</span>
            </div>
            <p className="font-hanken text-sm text-[#a2d1b5]/85 leading-relaxed">
              สถาบันที่ปรึกษากฎหมายชั้นนำ ให้บริการด้านอรรถคดี การควบรวมกิจการ ธุรกรรมระหว่างประเทศ และการวางแผนภาษีเชิงกลยุทธ์ตามมาตรฐานสากล
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="material-symbols-outlined text-[#efbf6a] text-[20px]">verified</span>
              <span className="font-hanken text-[11px] text-[#efbf6a] uppercase tracking-wider font-semibold">
                Licensed Thai Jurisprudence
              </span>
            </div>
          </div>

          {/* Col 2: Practice & Org Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-hanken text-sm text-white font-semibold uppercase tracking-wider">
              บริการหลักและโครงสร้าง
            </h4>
            <ul className="flex flex-col gap-2.5 font-hanken text-sm text-[#a2d1b5]/85">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNav('services', e)}
                  className="hover:text-[#efbf6a] transition-colors flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[15px] text-[#efbf6a]">gavel</span>
                  <span>บริการของเรา</span>
                </a>
              </li>
              <li>
                <a
                  href="#notarial"
                  onClick={(e) => handleNav('services', e)}
                  className="hover:text-[#efbf6a] transition-colors flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[15px] text-[#efbf6a]">verified</span>
                  <span>รับรองเอกสาร (Notarial Services)</span>
                </a>
              </li>
              <li>
                <a
                  href="#organization"
                  onClick={(e) => handleNav('organization-chart', e)}
                  className="hover:text-[#efbf6a] transition-colors"
                >
                  โครงสร้างและคณะกรรมการบริหาร
                </a>
              </li>
              <li>
                <a
                  href="#articles"
                  onClick={(e) => handleNav('articles', e)}
                  className="hover:text-[#efbf6a] transition-colors"
                >
                  คลังบทความและคำพิพากษา
                </a>
              </li>
              <li>
                <a
                  href="#consultation"
                  onClick={(e) => handleNav('contact', e)}
                  className="hover:text-[#efbf6a] transition-colors"
                >
                  นัดหมายปรึกษาคดีความ
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Detailed */}
          <div className="flex flex-col gap-4">
            <h4 className="font-hanken text-sm text-white font-semibold uppercase tracking-wider">
              ข้อมูลการติดต่อ
            </h4>
            <div className="flex flex-col gap-3 font-hanken text-sm text-[#a2d1b5]/85">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[#efbf6a] text-[18px] mt-0.5 shrink-0">location_on</span>
                <span>สำนักงาน: {contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#efbf6a] text-[18px] shrink-0">call</span>
                <a
                  href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
                  className="hover:text-[#efbf6a] transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#efbf6a] text-[18px] shrink-0">mail</span>
                <span>{contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#efbf6a] text-[18px] shrink-0">schedule</span>
                <span>จันทร์ - ศุกร์ 08:30 - 17:30 น.</span>
              </div>
            </div>
          </div>

          {/* Col 4: Channels & Security */}
          <div className="flex flex-col gap-4">
            <h4 className="font-hanken text-sm text-white font-semibold uppercase tracking-wider">
              การเชื่อมต่อและช่องทางสื่อสาร
            </h4>
            <p className="font-hanken text-sm text-[#a2d1b5]/85">
              ติดตามจดหมายข่าวเชิงลึกและแถลงการณ์ทางกฎหมายจากคณะทนายความ
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                title="Share"
                className="w-10 h-10 rounded-lg bg-[#0b3a26] flex items-center justify-center text-[#efbf6a] hover:bg-[#114b32] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">share</span>
              </a>
              <a
                href="#"
                title="LINE & Community"
                className="w-10 h-10 rounded-lg bg-[#0b3a26] flex items-center justify-center text-[#efbf6a] hover:bg-[#114b32] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">forum</span>
              </a>
              <a
                href="#"
                title="Official Portal"
                className="w-10 h-10 rounded-lg bg-[#0b3a26] flex items-center justify-center text-[#efbf6a] hover:bg-[#114b32] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">public</span>
              </a>
            </div>

            {/* Quick Admin Portal Access */}
            <div className="pt-2">
              <button
                onClick={onOpenAdminLogin}
                className="inline-flex items-center gap-1.5 text-xs text-[#a2d1b5]/60 hover:text-[#efbf6a] transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>เข้าสู่ระบบผู้ดูแลระบบ (Admin CMS)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub-footer Copyright */}
        <div className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#0e3b28] font-hanken text-xs text-[#a2d1b5]/70">
          <p>© 2024 HONGYOK LAW CO., LTD. All rights reserved. สงวนลิขสิทธิ์ตามพระราชบัญญัติ</p>
          <div className="flex items-center gap-6">
            <span className="uppercase tracking-wider text-[#a2d1b5]/80">Certitude &amp; Jurisprudence</span>
            <span className="uppercase tracking-wider text-[#efbf6a]">Bangkok, Thailand</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
