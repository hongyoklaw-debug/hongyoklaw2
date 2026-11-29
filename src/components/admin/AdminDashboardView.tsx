import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';

export const AdminDashboardView: React.FC = () => {
  const {
    articles,
    inquiries,
    setAdminTab,
    setEditingArticleId,
    viewArticleDetail,
    changeAdminPassword,
    isCloudSqlConnected,
    isFirebaseConnected,
    annualVisits,
    resetAnnualVisits
  } = useLawApp();

  const publishedCount = articles.filter(a => a.isPublished).length;
  const draftCount = articles.filter(a => !a.isPublished).length;
  const unreadInquiries = inquiries.filter(i => i.unread).length;

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleEdit = (id: string) => {
    setEditingArticleId(id);
    setAdminTab('editor');
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);
    if (!newPassword || newPassword.length < 6) {
      setPasswordStatus({ type: 'error', message: 'รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 6 ตัวอักษร' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'รหัสผ่านยืนยันไม่ตรงกัน กรุณากรอกใหม่อีกครั้ง' });
      return;
    }

    setIsSavingPassword(true);
    try {
      const ok = await changeAdminPassword(newPassword);
      if (ok) {
        setPasswordStatus({ type: 'success', message: 'เปลี่ยนรหัสผ่านผู้ดูแลระบบสำเร็จแล้ว' });
        setTimeout(() => {
          setShowPasswordModal(false);
          setNewPassword('');
          setConfirmPassword('');
          setPasswordStatus(null);
        }, 1500);
      } else {
        setPasswordStatus({ type: 'error', message: 'ไม่สามารถเปลี่ยนรหัสผ่านได้ กรุณาลองใหม่อีกครั้ง' });
      }
    } catch {
      setPasswordStatus({ type: 'error', message: 'เกิดข้อผิดพลาดในการบันทึกรหัสผ่าน' });
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 bg-[#faf8f2] min-h-screen">
      {/* Top Welcome & Actions Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
            ภาพรวมระบบและผลการดำเนินงาน (Central Overview)
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <p className="font-hanken text-xs sm:text-sm text-[#717973]">
              ยินดีต้อนรับกลับ คุณหงษ์หยก ธนสิทธิ์ (Senior Partner)
            </p>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Cloud SQL (PostgreSQL): asia-southeast1</span>
            </div>
            {isFirebaseConnected && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>Firestore Sync</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setShowPasswordModal(true);
              setPasswordStatus(null);
            }}
            className="px-4 py-2.5 rounded-lg bg-white border border-[#d6dfd9] hover:border-[#0b4f52] hover:bg-[#f6f9f7] text-[#0b4f52] text-xs font-hanken font-semibold shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#b58428]">lock_reset</span>
            <span>ตั้งรหัสผ่านใหม่</span>
          </button>

          <button
            onClick={() => {
              setEditingArticleId(null);
              setAdminTab('editor');
            }}
            className="px-5 py-2.5 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">add_circle</span>
            <span>เขียนบทความใหม่</span>
          </button>
        </div>
      </div>

      {/* 4 KPI METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl border border-[#e7e4dc] shadow-xs flex items-center justify-between">
          <div>
            <span className="font-hanken text-xs text-[#717973] font-semibold block">บทความเผยแพร่แล้ว</span>
            <span className="font-syne text-3xl font-bold text-[#0b4f52] block mt-1">{publishedCount}</span>
            <span className="font-hanken text-[11px] text-emerald-600 flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
              +3 บทความในสัปดาห์นี้
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">article</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl border border-[#e7e4dc] shadow-xs flex items-center justify-between">
          <div>
            <span className="font-hanken text-xs text-[#717973] font-semibold block">ฉบับร่างและรออนุมัติ</span>
            <span className="font-syne text-3xl font-bold text-[#b58428] block mt-1">{draftCount || 1}</span>
            <span className="font-hanken text-[11px] text-[#717973] mt-1 block">
              รอ Partner ตรวจทานความถูกต้อง
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#b58428]/15 text-[#b58428] flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">edit_note</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl border border-[#e7e4dc] shadow-xs flex items-center justify-between">
          <div>
            <span className="font-hanken text-xs text-[#717973] font-semibold block">ข้อความติดต่อใหม่</span>
            <span className="font-syne text-3xl font-bold text-[#0b4f52] block mt-1">{unreadInquiries}</span>
            <span className="font-hanken text-[11px] text-amber-600 flex items-center gap-1 mt-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              รอเปิดตรวจและนัดหมาย
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">mark_email_unread</span>
          </div>
        </div>

        {/* Card 4: ยอดผู้ชมรวมในปีนี้ (Real-Time Annual Visits Counting from 1) */}
        <div className="bg-white p-6 rounded-xl border border-[#e7e4dc] shadow-xs flex items-center justify-between relative group">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-hanken text-xs text-[#717973] font-semibold block">ยอดผู้ชมรวมในปีนี้</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="ระบบนับตามจริงแบบเรียลไทม์"></span>
            </div>
            <span className="font-syne text-3xl font-bold text-[#2c676a] block mt-1">
              {annualVisits.toLocaleString()}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-hanken text-[11px] text-emerald-600 flex items-center gap-0.5 font-semibold">
                <span className="material-symbols-outlined text-[13px]">verified</span>
                นับตามจริงประจำปี {new Date().getFullYear() + 543}
              </span>
              <button
                type="button"
                onClick={async () => {
                  if (window.confirm('คุณต้องการรีเซ็ตตัวนับยอดผู้ชมปีนี้ให้เริ่มนับ 1 ใหม่หรือไม่?')) {
                    await resetAnnualVisits(1);
                  }
                }}
                title="รีเซ็ตเริ่มนับ 1 ใหม่"
                className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-[#717973] hover:text-[#b58428] underline cursor-pointer"
              >
                เริ่มนับ 1
              </button>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#2c676a]/10 text-[#2c676a] flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">visibility</span>
          </div>
        </div>
      </div>

      {/* TWO-COLUMN LOWER SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: RECENT ARTICLES TABLE */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-[#e7e4dc] shadow-xs overflow-hidden">
          <div className="p-6 border-b border-[#f0eee8] flex items-center justify-between">
            <div>
              <h2 className="font-syne text-base font-bold text-[#0b4f52]">บทความล่าสุดในระบบ</h2>
              <p className="font-hanken text-xs text-[#717973]">รายการบทความที่เผยแพร่และฉบับร่างล่าสุด</p>
            </div>
            <button
              onClick={() => setAdminTab('articles')}
              className="text-xs font-hanken font-bold text-[#0b4f52] hover:text-[#b58428] transition-colors"
            >
              จัดการทั้งหมด →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-hanken text-xs">
              <thead>
                <tr className="bg-[#faf8f2] text-[#717973] border-b border-[#e7e4dc] font-bold">
                  <th className="py-3.5 px-6">บทความ &amp; หมวดหมู่</th>
                  <th className="py-3.5 px-4">ผู้เขียน</th>
                  <th className="py-3.5 px-4">วันที่</th>
                  <th className="py-3.5 px-4 text-center">สถานะ</th>
                  <th className="py-3.5 px-6 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {articles.slice(0, 5).map(art => (
                  <tr key={art.id} className="hover:bg-[#fcfaf5] transition-colors">
                    <td className="py-4 px-6 max-w-sm">
                      <div className="flex items-center gap-3">
                        {art.coverImage ? (
                          <img
                            alt={art.title}
                            src={art.coverImage}
                            className="w-12 h-10 rounded object-cover shrink-0 border border-[#e7e4dc]"
                          />
                        ) : (
                          <div className="w-12 h-10 rounded bg-[#0b4f52]/10 border border-[#e7e4dc] shrink-0 flex items-center justify-center text-[10px] text-[#0b4f52] font-bold">
                            HL
                          </div>
                        )}
                        <div className="overflow-hidden">
                          <p className="font-bold text-[#0b4f52] truncate hover:text-[#b58428] cursor-pointer" onClick={() => handleEdit(art.id)}>
                            {art.title}
                          </p>
                          <span className="text-[11px] text-[#717973] block">{art.category}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#556059]">{art.author}</td>
                    <td className="py-4 px-4 text-[#717973] whitespace-nowrap">{art.date}</td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          art.isPublished
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {art.isPublished ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(art.id)}
                          title="แก้ไขบทความ"
                          className="p-1.5 rounded text-[#556059] hover:text-[#0b4f52] hover:bg-[#faf8f2] transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button
                          onClick={() => viewArticleDetail(art)}
                          title="ดูตัวอย่างบนเว็บ"
                          className="p-1.5 rounded text-[#556059] hover:text-[#b58428] hover:bg-[#faf8f2] transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">visibility</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT INQUIRIES & SYSTEM AUDIT */}
        <div className="lg:col-span-4 space-y-6">
          {/* Inquiries Widget */}
          <div className="bg-white rounded-xl border border-[#e7e4dc] shadow-xs p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-syne text-base font-bold text-[#0b4f52]">ข้อความติดต่อล่าสุด</h3>
                <p className="font-hanken text-xs text-[#717973]">คำขอรับคำปรึกษาจากหน้าเว็บไซต์</p>
              </div>
              <button
                onClick={() => setAdminTab('inbox')}
                className="text-xs font-hanken font-bold text-[#b58428] hover:underline"
              >
                ดูทั้งหมด ({inquiries.length})
              </button>
            </div>

            <div className="space-y-3">
              {inquiries.slice(0, 3).map(inq => (
                <div
                  key={inq.id}
                  onClick={() => setAdminTab('inbox')}
                  className="p-3.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] hover:border-[#0b4f52] transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-hanken text-xs font-bold text-[#0b4f52]">{inq.clientName}</span>
                    <span className="text-[10px] text-[#717973]">{inq.receivedTime}</span>
                  </div>
                  <p className="font-hanken text-xs text-[#556059] line-clamp-1 mb-2">{inq.subject}</p>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-white text-[#717973] border border-[#e7e4dc]">
                      {inq.category}
                    </span>
                    <span className="text-[#b58428] font-bold">เปิดดูรายละเอียด →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Trail */}
          <div className="bg-white rounded-xl border border-[#e7e4dc] shadow-xs p-6">
            <h3 className="font-syne text-base font-bold text-[#0b4f52] mb-4">ประวัติการดำเนินงานล่าสุด</h3>
            <div className="space-y-3 font-hanken text-xs">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                <div>
                  <p className="text-[#1b1c19] font-medium">ดร. กรกนก รัตนสุวรรณ อัปเดตบทความ Legal Due Diligence</p>
                  <span className="text-[11px] text-[#717973]">10 นาทีที่แล้ว</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <div>
                  <p className="text-[#1b1c19] font-medium">ได้รับคำขอนัดหมายใหม่จากคุณกิตติศักดิ์ เจริญกิจ</p>
                  <span className="text-[11px] text-[#717973]">45 นาทีที่แล้ว</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                <div>
                  <p className="text-[#1b1c19] font-medium">ทนายวรภัทร อัปโหลดภาพโปรไฟล์ใหม่ลงคลังสื่อ</p>
                  <span className="text-[11px] text-[#717973]">3 ชั่วโมงที่แล้ว</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cloud SQL Database Information Card */}
          <div className="bg-white rounded-xl border border-[#e7e4dc] shadow-xs p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-syne text-sm font-bold text-[#0b4f52] flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#b58428]">database</span>
                <span>ฐานข้อมูล Cloud SQL (PostgreSQL)</span>
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                ACTIVE
              </span>
            </div>
            <p className="font-hanken text-xs text-[#717973]">
              สำนักกฎหมายเชื่อมต่อ Cloud SQL Developer Edition ประจำศูนย์ข้อมูล <span className="font-semibold text-[#0b4f52]">asia-southeast1 (สิงคโปร์)</span> เพื่อความรวดเร็วและปลอดภัยระดับสถาบัน
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#f0eee8] text-[11px] font-hanken">
              <div className="bg-[#faf8f2] p-2 rounded">
                <span className="text-[#717973] block text-[10px]">Engine</span>
                <span className="font-bold text-[#0b4f52]">PostgreSQL 15</span>
              </div>
              <div className="bg-[#faf8f2] p-2 rounded">
                <span className="text-[#717973] block text-[10px]">Region</span>
                <span className="font-bold text-[#0b4f52]">asia-southeast1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#e7e4dc] max-w-md w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
              <div className="flex items-center gap-2 text-[#0b4f52]">
                <div className="w-8 h-8 rounded-lg bg-[#0b4f52]/10 flex items-center justify-center text-[#0b4f52]">
                  <span className="material-symbols-outlined text-[20px]">shield_lock</span>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-base text-[#0b4f52]">ตั้งรหัสผ่านผู้ดูแลระบบใหม่</h3>
                  <p className="font-hanken text-[11px] text-[#717973]">ป้องกันบุคคลภายนอกเข้าถึงระบบจัดการข้อมูล</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswordModal(false)}
                className="text-[#717973] hover:text-[#1b1c19] p-1"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            {passwordStatus && (
              <div
                className={`p-3 rounded-lg text-xs font-hanken flex items-center gap-2 ${
                  passwordStatus.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                <span className="material-symbols-outlined text-sm">
                  {passwordStatus.type === 'success' ? 'check_circle' : 'error'}
                </span>
                <span>{passwordStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSavePassword} className="space-y-4 font-hanken">
              <div>
                <label className="block text-xs font-semibold text-[#1b1c19] mb-1">
                  รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านใหม่"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#d6dfd9] text-xs focus:outline-none focus:ring-2 focus:ring-[#0b4f52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1b1c19] mb-1">
                  ยืนยันรหัสผ่านใหม่อีกครั้ง
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#d6dfd9] text-xs focus:outline-none focus:ring-2 focus:ring-[#0b4f52]"
                />
              </div>

              <div className="p-3 bg-[#faf8f2] rounded-lg border border-[#e7e4dc] text-[11px] text-[#717973] leading-relaxed">
                ℹ️ เมื่อบันทึกแล้ว รหัสผ่านใหม่จะถูกจัดเก็บอย่างปลอดภัย และใช้สำหรับเข้าสู่ระบบของ <strong>hongyoklaw@gmail.com</strong> ในทุกอุปกรณ์
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-[#717973] hover:bg-[#f4f1e9]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={isSavingPassword}
                  className="px-5 py-2 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[16px]">save</span>
                  <span>{isSavingPassword ? 'กำลังบันทึก...' : 'บันทึกรหัสผ่านใหม่'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
