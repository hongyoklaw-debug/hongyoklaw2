import React from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { AdminTab } from '../../types';

export const AdminSidebar: React.FC = () => {
  const { adminTab, setAdminTab, setEditingArticleId, setViewMode, logoutAdmin, articles, inquiries, orgMembers, mediaAssets, isFirebaseConnected } = useLawApp();

  const unreadInquiries = inquiries.filter(i => i.unread).length;

  const navItems: { id: AdminTab; label: string; icon: string; count?: number; dot?: boolean }[] = [
    { id: 'dashboard', label: 'แดชบอร์ดภาพรวม', icon: 'dashboard' },
    { id: 'articles', label: 'จัดการบทความ', icon: 'article', count: articles.length },
    { id: 'editor', label: 'เขียนบทความใหม่', icon: 'edit_document' },
    { id: 'organization', label: 'โครงสร้างองค์กร', icon: 'account_tree', count: orgMembers.length },
    { id: 'media', label: 'คลังรูปภาพและสื่อ', icon: 'perm_media', count: mediaAssets.length },
    { id: 'inbox', label: 'ข้อความติดต่อ', icon: 'inbox', count: unreadInquiries, dot: unreadInquiries > 0 }
  ];

  return (
    <>
      {/* Mobile Top Header for Admin */}
      <div className="md:hidden bg-[#072417] text-white p-4 flex items-center justify-between border-b border-[#0d3b27] sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <img
            alt="HONGYOK LAW Swan Logo"
            className="h-7 w-auto object-contain brightness-125"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq-MTAnrmlUVb39IGRJajkUfX2UOV68rBjts340NBYwGfDif85N8WD-Dh41A3_TmSxUVJ2w57uiYrMNae7FGub7_NZl9EnstQ-yeUyyVfabWgiKS5NWpqXKNzBn8hCJEUxDOzBBxbIxjL_lkpjesJfo4G314coI5MrZFZng8AtDtgby_5zDgCax0X-LttaC_6V2nd5rd4va3LLo7-fJyaRLFOdEI_cpqfoFIV-yrZN3TbFbWp7nKJHMiDTy7-mucFb6Cc"
          />
          <div>
            <h1 className="font-syne text-sm font-bold text-white leading-tight">HONGYOK LAW</h1>
            <p className="font-hanken text-[9px] text-[#efbf6a] uppercase tracking-widest font-semibold">
              Admin CMS
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('website')}
            title="ดูหน้าเว็บ"
            className="p-1.5 rounded-lg bg-[#0b3a26] text-[#efbf6a] text-xs flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">public</span>
            <span className="text-[10px]">หน้าเว็บ</span>
          </button>
          <button
            onClick={logoutAdmin}
            title="ออกจากระบบ"
            className="p-1.5 rounded-lg bg-[#0b3a26] text-red-400"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Scroll Bar */}
      <div className="md:hidden bg-[#0a2f1f] text-white px-3 py-2 border-b border-[#0d3b27] flex items-center gap-2 overflow-x-auto sticky top-[57px] z-30 no-scrollbar">
        {navItems.map(item => {
          const isActive = adminTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'editor') {
                  setEditingArticleId(null);
                }
                setAdminTab(item.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#efbf6a] text-[#051f14] shadow-xs'
                  : 'text-[#a2d1b5] bg-[#072417] hover:bg-[#114b32]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
              <span>{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${isActive ? 'bg-[#051f14] text-[#efbf6a]' : 'bg-[#efbf6a] text-[#051f14]'}`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#072417] text-white flex-col justify-between shrink-0 border-r border-[#0d3b27] h-screen sticky top-0 z-30 shadow-xl">
      {/* Brand Header */}
      <div>
        <div className="p-6 border-b border-[#0d3b27] flex items-center gap-3">
          <img
            alt="HONGYOK LAW Swan Logo"
            className="h-9 w-auto object-contain brightness-125"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq-MTAnrmlUVb39IGRJajkUfX2UOV68rBjts340NBYwGfDif85N8WD-Dh41A3_TmSxUVJ2w57uiYrMNae7FGub7_NZl9EnstQ-yeUyyVfabWgiKS5NWpqXKNzBn8hCJEUxDOzBBxbIxjL_lkpjesJfo4G314coI5MrZFZng8AtDtgby_5zDgCax0X-LttaC_6V2nd5rd4va3LLo7-fJyaRLFOdEI_cpqfoFIV-yrZN3TbFbWp7nKJHMiDTy7-mucFb6Cc"
          />
          <div>
            <h1 className="font-syne text-base font-bold text-white leading-tight">HONGYOK LAW</h1>
            <p className="font-hanken text-[10px] text-[#efbf6a] uppercase tracking-widest font-semibold mt-0.5">
              Admin CMS Portal
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="p-4 space-y-1.5 font-hanken">
          <p className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-[#a2d1b5]/60">
            ระบบจัดการข้อมูลหลัก
          </p>
          {navItems.map(item => {
            const isActive = adminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'editor') {
                    setEditingArticleId(null);
                  }
                  setAdminTab(item.id);
                }}
                className={`w-full px-3.5 py-2.5 rounded-lg flex items-center justify-between text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#114b32] text-[#efbf6a] shadow-sm'
                    : 'text-[#a2d1b5] hover:bg-[#0c3924] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-[#efbf6a]' : 'text-[#a2d1b5]'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.dot
                        ? 'bg-amber-500 text-white animate-pulse'
                        : isActive
                        ? 'bg-[#efbf6a] text-[#051f14]'
                        : 'bg-[#0d3b27] text-[#a2d1b5]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Firebase Cloud Connection Status */}
        <div className="px-4 py-2">
          <div className="bg-[#0b3824] border border-[#135035] rounded-lg p-2.5 flex items-center gap-2.5 text-xs">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isFirebaseConnected ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-emerald-400/70'}`} />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-white leading-none">Firebase Firestore</p>
              <p className="text-[9px] text-[#a2d1b5] truncate mt-0.5">เชื่อมต่อฐานข้อมูล & ลบเรียลไทม์</p>
            </div>
          </div>
        </div>
      </div>

      {/* User Profile & View Website Toggle */}
      <div className="p-4 border-t border-[#0d3b27] space-y-3 font-hanken">
        <button
          onClick={() => setViewMode('website')}
          className="w-full py-2.5 px-3 rounded-lg bg-[#0b3a26] hover:bg-[#114b32] text-xs text-[#efbf6a] font-semibold flex items-center justify-center gap-2 border border-[#1a5539] transition-all cursor-pointer shadow-xs"
        >
          <span className="material-symbols-outlined text-[18px]">public</span>
          <span>ดูหน้าเว็บไซต์ (Public Site)</span>
        </button>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2.5">
            <img
              alt="Admin Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA"
              className="w-8 h-8 rounded-full object-cover border border-[#efbf6a]"
            />
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">นายหงษ์หยก ธนสิทธิ์</p>
              <p className="text-[10px] text-[#a2d1b5] truncate">Managing Partner</p>
            </div>
          </div>
          <button
            onClick={logoutAdmin}
            title="ออกจากระบบ"
            className="text-[#a2d1b5] hover:text-red-400 p-1 rounded hover:bg-[#0c3924] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
    </>
  );
};
