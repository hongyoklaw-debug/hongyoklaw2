import React, { useState, useEffect } from 'react';
import { useLawApp } from '../../context/LawAppContext';

interface AdminLoginViewProps {
  onClose?: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({ onClose }) => {
  const { loginAdmin, setViewMode } = useLawApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [timeStr, setTimeStr] = useState('BKK 14:14:42');

  // Real-time clock for Bangkok
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bkkTime = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Bangkok',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setTimeStr(`BKK ${bkkTime}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim()) {
      setErrorMessage('กรุณาระบุบัญชีผู้ใช้งาน / อีเมล');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('กรุณาระบุรหัสผ่านประจำตัว');
      return;
    }
    const success = loginAdmin(email, password, rememberMe);
    if (success) {
      if (onClose) onClose();
    } else {
      setErrorMessage('อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบและลองใหม่อีกครั้ง');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#051f14] flex flex-col justify-between overflow-y-auto">
      {/* Background Guilloche Security Ambient Glow */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#efbf6a_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#0b4f52]/40 blur-[150px] pointer-events-none"></div>

      {/* Top Security Status Bar */}
      <div className="relative z-10 w-full px-6 py-4 flex items-center justify-between border-b border-[#0b3a26] text-xs font-hanken text-[#a2d1b5]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="uppercase tracking-wider font-semibold text-white">ONLINE • SECURE GATEWAY</span>
          </div>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="hidden sm:inline">256-BIT ENCRYPTION</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[#efbf6a] font-bold">{timeStr}</span>
          <button
            onClick={() => {
              if (onClose) onClose();
              else setViewMode('website');
            }}
            className="text-xs text-[#a2d1b5] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span>กลับสู่หน้าเว็บไซต์</span>
          </button>
        </div>
      </div>

      {/* Center Executive Authentication Card */}
      <div className="relative z-10 my-auto py-10 px-4 flex justify-center items-center">
        <div className="w-full max-w-md bg-[#0b3a26]/90 backdrop-blur-xl rounded-2xl border border-[#1a5539] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Official Emblem & Firm Title */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#051f14] border border-[#efbf6a]/30 flex items-center justify-center mb-4 shadow-lg">
              <img
                alt="HONGYOK LAW Swan"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq-MTAnrmlUVb39IGRJajkUfX2UOV68rBjts340NBYwGfDif85N8WD-Dh41A3_TmSxUVJ2w57uiYrMNae7FGub7_NZl9EnstQ-yeUyyVfabWgiKS5NWpqXKNzBn8hCJEUxDOzBBxbIxjL_lkpjesJfo4G314coI5MrZFZng8AtDtgby_5zDgCax0X-LttaC_6V2nd5rd4va3LLo7-fJyaRLFOdEI_cpqfoFIV-yrZN3TbFbWp7nKJHMiDTy7-mucFb6Cc"
                className="h-10 w-auto object-contain brightness-125"
              />
            </div>

            <h2 className="font-syne text-xl sm:text-2xl text-white font-bold tracking-tight">
              HONGYOK LAW <span className="text-[#efbf6a] font-normal">CO., LTD.</span>
            </h2>
            <p className="font-hanken text-[11px] text-[#efbf6a] uppercase tracking-widest font-semibold mt-1">
              Legal CMS &amp; Management Portal
            </p>
          </div>

          {/* Warning Banner */}
          <div className="p-3.5 rounded-lg bg-[#051f14] border border-[#efbf6a]/30 mb-6 flex items-start gap-2.5">
            <span className="material-symbols-outlined text-[#efbf6a] text-[18px] shrink-0 mt-0.5">lock</span>
            <p className="font-hanken text-[11px] text-[#a2d1b5] leading-snug">
              พื้นที่เฉพาะบุคลากรภายในสำนักกฎหมายเท่านั้น การเข้าถึงโดยไม่ได้รับอนุญาตมีโทษตาม พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-lg bg-red-900/40 border border-red-500/50 text-red-200 text-xs font-hanken mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-red-400 text-[18px]">error</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-hanken text-xs font-semibold text-[#a2d1b5] mb-1.5">
                บัญชีผู้ใช้งาน / อีเมล
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a2d1b5]/60 text-[18px]">
                  account_circle
                </span>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#051f14] border border-[#1a5539] text-white placeholder:text-white/30 text-xs font-hanken focus:outline-none focus:ring-2 focus:ring-[#efbf6a]"
                  placeholder="กรอกอีเมล เช่น hongyoklaw@gmail.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-hanken text-xs font-semibold text-[#a2d1b5]">
                  รหัสผ่านประจำตัว
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-[11px] text-[#efbf6a] font-hanken cursor-pointer hover:underline"
                >
                  ลืมรหัสผ่าน?
                </button>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a2d1b5]/60 text-[18px]">
                  key
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="w-full pl-10 pr-10 py-3 rounded-lg bg-[#051f14] border border-[#1a5539] text-white placeholder:text-white/30 text-xs font-hanken focus:outline-none focus:ring-2 focus:ring-[#efbf6a]"
                  placeholder="กรอกรหัสผ่าน"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a2d1b5]/60 hover:text-white"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-[#efbf6a] focus:ring-[#efbf6a] bg-[#051f14] border-[#1a5539]"
              />
              <label htmlFor="remember" className="font-hanken text-xs text-[#a2d1b5] cursor-pointer">
                จำการเข้าสู่ระบบบนเครื่องนี้ 30 วัน
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#efbf6a] hover:bg-[#d8a855] text-[#051f14] font-hanken font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span className="material-symbols-outlined text-[18px]">lock_open</span>
              <span>เข้าสู่ระบบจัดการข้อมูล (Authenticate)</span>
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#0b3a26] border border-[#efbf6a]/40 rounded-xl max-w-sm w-full p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1a5539] pb-3">
              <div className="flex items-center gap-2 text-[#efbf6a]">
                <span className="material-symbols-outlined">help</span>
                <h3 className="font-syne font-bold text-base">ช่วยเหลือการเข้าสู่ระบบ</h3>
              </div>
              <button
                onClick={() => setShowForgotModal(false)}
                className="text-[#a2d1b5] hover:text-white"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <div className="space-y-3 font-hanken text-xs text-[#d1e5db] leading-relaxed">
              <p>
                พื้นที่นี้สงวนไว้สำหรับบุคลากรของ <strong>สำนักกฎหมาย หงษ์หยก ลอว์</strong> เท่านั้น
              </p>
              <div className="p-3 bg-[#051f14] rounded-lg border border-[#1a5539]">
                <p className="text-[#efbf6a] font-semibold mb-1">บัญชีผู้ดูแลระบบมาตรฐาน:</p>
                <p className="text-white/90">อีเมล: <code className="text-[#efbf6a]">hongyoklaw@gmail.com</code></p>
                <p className="text-white/90 mt-1">รหัสผ่านเริ่มต้น: <code className="text-[#efbf6a]">admin123</code> หรือ <code className="text-[#efbf6a]">hongyoklaw</code></p>
                <p className="text-[11px] text-[#a2d1b5] mt-1.5">
                  *(เมื่อเข้าสู่ระบบแล้ว สามารถเปลี่ยนรหัสผ่านส่วนตัวใหม่ได้ที่หน้าแดชบอร์ด)
                </p>
              </div>
              <p className="text-[11px] text-[#a2d1b5]/80">
                หากท่านได้เปลี่ยนรหัสผ่านไปแล้วและจำไม่ได้ โปรดติดต่อเจ้าหน้าที่ดูแลระบบของสำนักงาน
              </p>
            </div>
            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2.5 rounded-lg bg-[#efbf6a] hover:bg-[#d8a855] text-[#051f14] font-bold text-xs"
            >
              รับทราบ
            </button>
          </div>
        </div>
      )}

      {/* Footer Security Notice */}
      <div className="relative z-10 w-full px-6 py-4 text-center border-t border-[#0b3a26] text-[11px] font-hanken text-[#a2d1b5]/60">
        IT Security &amp; Infrastructure Center • Sathorn Tower 18th Floor • Bangkok, Thailand
      </div>
    </div>
  );
};
