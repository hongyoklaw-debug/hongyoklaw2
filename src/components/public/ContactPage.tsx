import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';

export const ContactPage: React.FC = () => {
  const { addInquiry, contactInfo, setActiveTab } = useLawApp();

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('สัญญาธุรกิจ M&A และควบรวมกิจการ');
  const [details, setDetails] = useState('');
  const [pdpaConsent, setPdpaConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !pdpaConsent) return;

    addInquiry({
      clientName: fullName,
      company: company || 'บุคคลธรรมดา',
      phone,
      email,
      category,
      message: details || 'ขอรับคำปรึกษาข้อกฎหมาย'
    });

    setSubmitted(true);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#faf8f2] min-h-screen">
      {/* 1. SOVEREIGN EXECUTIVE DARK INVERSION TOP BANNER */}
      <section className="w-full bg-[#051f14] text-white pt-10 sm:pt-14 pb-14 sm:pb-20 relative overflow-hidden border-b border-[#0b3a26] shadow-xl">
        <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full bg-[#efbf6a]/10 blur-[130px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-white/5 border border-[#efbf6a]/30 mb-3 sm:mb-4">
            <span className="w-2 h-2 rounded-full bg-[#efbf6a] animate-pulse"></span>
            <span className="font-hanken text-[10px] sm:text-[11px] uppercase tracking-widest text-[#efbf6a] font-semibold">
              EXECUTIVE LIAISON &amp; INTAKE DOSSIER
            </span>
          </div>

          <h1 className="font-syne text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            ติดต่อสำนักกฎหมาย <span className="text-[#efbf6a]">หงษ์หยก ลอว์</span>
          </h1>

          <p className="font-hanken text-xs sm:text-sm lg:text-base text-[#a2d1b5] max-w-2xl mx-auto leading-relaxed">
            ศูนย์ประสานงานว่าความ ให้คำปรึกษาทางกฎหมาย และบริหารจัดการคดีความชั้นสูงสำหรับองค์กรธุรกิจและบุคคลผู้ทรงเกียรติ
          </p>

          {/* Gold Diamond Accent Rule */}
          <div className="flex items-center justify-center gap-3 mt-4 sm:mt-6">
            <div className="w-8 sm:w-12 h-[1px] bg-[#efbf6a]/40"></div>
            <div className="w-2 h-2 rotate-45 bg-[#efbf6a]"></div>
            <div className="w-8 sm:w-12 h-[1px] bg-[#efbf6a]/40"></div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL TWO-COLUMN DOSSIER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: CLIENT INTAKE FORM */}
          <div className="lg:col-span-7 bg-white p-5 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl border border-[#e7e4dc] shadow-md relative">
            <div className="flex items-center justify-between pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-[#f0eee8]">
              <div>
                <span className="font-hanken text-xs uppercase tracking-wider text-[#b58428] font-bold block mb-1">
                  OFFICIAL INTAKE
                </span>
                <h2 className="font-syne text-lg sm:text-2xl text-[#0b4f52] font-bold">
                  แบบฟอร์มขอนัดหมายและรับคำปรึกษาทางคดี
                </h2>
              </div>
              <span className="material-symbols-outlined text-[#0b4f52] text-[28px] sm:text-[32px] shrink-0">edit_note</span>
            </div>

            {submitted ? (
              <div className="p-8 rounded-xl bg-[#f4fbf7] border border-emerald-300 text-center space-y-4 my-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[36px]">verified</span>
                </div>
                <h3 className="font-syne text-xl font-bold text-[#0b4f52]">
                  รับข้อมูลคำขอปรึกษาเรียบร้อยแล้ว
                </h3>
                <p className="font-hanken text-sm text-[#556059] max-w-md mx-auto leading-relaxed">
                  สำนักกฎหมาย HONGYOK LAW ได้รับข้อมูลของท่านแล้ว ฝ่ายเลขานุการคดีจะมอบหมายให้ทนายความผู้เชี่ยวชาญตรงสาขาติดต่อกลับทางหมายเลขโทรศัพท์ <strong>{phone}</strong> ภายใน 24 ชั่วโมง
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setCompany('');
                      setPhone('');
                      setEmail('');
                      setDetails('');
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#0b4f52] text-white text-xs font-hanken font-semibold shadow-xs hover:bg-[#083e40] transition-colors"
                  >
                    ส่งข้อมูลกรณีใหม่อีกครั้ง
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                      ชื่อ-นามสกุล ผู้ติดต่อ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="เช่น คุณกิตติศักดิ์ เจริญกิจ"
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                    />
                  </div>

                  <div>
                    <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                      นิติบุคคล / องค์กร (ถ้ามี)
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={e => setCompany(e.target.value)}
                      placeholder="เช่น บริษัท สยามเทรดดิ้ง กรุ๊ป จำกัด"
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                      หมายเลขโทรศัพท์ติดต่อกลับ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="08X-XXX-XXXX"
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                    />
                  </div>

                  <div>
                    <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                      ที่อยู่อีเมลทางการ
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="client@organization.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                    หมวดหมู่คดีความที่ต้องการปรึกษา <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40 cursor-pointer"
                  >
                    <option value="ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services Attorney)">ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services Attorney)</option>
                    <option value="บริการรับว่าความทั่วราชอาณาจักร (Litigation)">บริการรับว่าความทั่วราชอาณาจักร (Litigation)</option>
                    <option value="คดีแพ่ง (Civil Case)">คดีแพ่ง (Civil Case)</option>
                    <option value="คดีอาญา (Criminal Case)">คดีอาญา (Criminal Case)</option>
                    <option value="คดีครอบครัว (Family Law)">คดีครอบครัว (Family Law)</option>
                    <option value="คดีแรงงาน (Labour Law)">คดีแรงงาน (Labour Law)</option>
                    <option value="คดีที่ดิน (Real Estate)">คดีที่ดิน (Real Estate)</option>
                    <option value="คดีล้มละลาย (Bankruptcy)">คดีล้มละลาย (Bankruptcy)</option>
                    <option value="คดีมรดก (The Legacy) ฟ้องแบ่งมรดก จัดการมรดก พินัยกรรม">คดีมรดก (The Legacy) ฟ้องแบ่งมรดก จัดการมรดก พินัยกรรม</option>
                    <option value="คดีทรัพย์สินทางปัญญาและลิขสิทธิ์ (IP & Piracy Lawsuit)">คดีทรัพย์สินทางปัญญาและลิขสิทธิ์ (IP &amp; Piracy Lawsuit)</option>
                    <option value="คดีเช็ค เช็คเด้ง ความผิดอันเกิดจากการใช้เช็ค">คดีเช็ค เช็คเด้ง ความผิดอันเกิดจากการใช้เช็ค</option>
                    <option value="คดีผู้บริโภค บัตรเครดิต สินเชื่อ ค้ำประกัน จำนอง">คดีผู้บริโภค บัตรเครดิต สินเชื่อ ค้ำประกัน จำนอง</option>
                    <option value="คดียาเสพติด มีไว้ครอบครอง จำหน่าย หรือเสพ">คดียาเสพติด มีไว้ครอบครอง จำหน่าย หรือเสพ</option>
                    <option value="รับทำอุทธรณ์ – ฎีกา แก้อุทธรณ์ – ฎีกา คดีแพ่ง และคดีอาญา">รับทำอุทธรณ์ – ฎีกา แก้อุทธรณ์ – ฎีกา คดีแพ่ง และคดีอาญา</option>
                    <option value="บริการด้านทะเบียนพาณิชย์และธุรกิจ (Corporate Business)">บริการด้านทะเบียนพาณิชย์และธุรกิจ (Corporate Business)</option>
                    <option value="ประกันตัวผู้ต้องหา ชั้นตำรวจ และชั้นศาล">ประกันตัวผู้ต้องหา ชั้นตำรวจ และชั้นศาล</option>
                    <option value="บริการด้านกฎหมายและคดีความอื่นๆ">บริการด้านกฎหมายและคดีความอื่นๆ</option>
                  </select>
                </div>

                <div>
                  <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                    รายละเอียดข้อเท็จจริงเบื้องต้น (Brief Overview)
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={e => setDetails(e.target.value)}
                    placeholder="ระบุข้อเท็จจริง ประเด็นข้อพิพาท หรือความประสงค์ในการรับคำปรึกษา..."
                    className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                  ></textarea>
                </div>

                {/* PDPA Agreement Checkbox */}
                <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc]">
                  <input
                    type="checkbox"
                    id="pdpa-check"
                    checked={pdpaConsent}
                    onChange={e => setPdpaConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-[#0b4f52] focus:ring-[#0b4f52] cursor-pointer"
                  />
                  <label htmlFor="pdpa-check" className="font-hanken text-[11px] text-[#556059] leading-snug cursor-pointer">
                    ข้าพเจ้ายินยอมให้สำนักกฎหมายจัดเก็บข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) เพื่อประโยชน์ในการติดต่อและประเมินคดี โดยสำนักกฎหมายจะรักษาความลับนี้เป็นความลับสูงสุดแห่งวิชาชีพทนายความ
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!pdpaConsent}
                  className={`w-full py-4 rounded-lg font-hanken font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    pdpaConsent
                      ? 'bg-[#0b4f52] hover:bg-[#083e40] text-white'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[#e8b965]">send</span>
                  <span>ยืนยันการส่งข้อมูลนัดหมายปรึกษา</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: LOCATION & CONTACT CHANNELS */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters Photo Card */}
            <div className="rounded-2xl overflow-hidden bg-white border border-[#e7e4dc] shadow-sm">
              <div className="relative h-48 sm:h-56">
                <img
                  alt="Sathorn Tower Headquarters"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJPmWL9vQq2xd9PEoT5JZgdlw-h7MM04xgzUy0EGtj38VjES83zNJnpP6vErgf5pGL1yzCSh4iJfwjOCPG9QIaSbOEPK9cy8b_lXNPGBC23yuJo0E9v9nsR-7GiI9aifO_Eh6Lg2VXJT_MAajiP6n2-O97B__JzQrofGRc_HgcV2humnhQaBC7r5lQuc3QJw83lnpqGF7Q_9BG-J1ou3XM3vbP6ZVcXUPAKgUkPhKFi3JkOR6akt2Nbw"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-hanken text-[11px] text-[#efbf6a] uppercase tracking-wider font-bold">
                    OFFICE HEADQUARTERS
                  </span>
                  <h3 className="font-syne text-lg font-bold leading-tight mt-0.5">
                    อาคารลอนดอน ชั้น 2 (ซิตี้เกท คอนโด กมลา)
                  </h3>
                </div>
              </div>

              {/* Embedded Map Mock Card */}
              <div className="p-5 border-b border-[#f0eee8] bg-[#f7f5ed] relative h-48 flex items-center justify-center overflow-hidden">
                {/* Visual map roads & river grid */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full border-t border-b border-[#0b4f52]/40 flex flex-col justify-around">
                    <div className="h-[2px] bg-[#0b4f52]/30 w-full rotate-6"></div>
                    <div className="h-[2px] bg-[#0b4f52]/30 w-full -rotate-3"></div>
                    <div className="h-6 bg-blue-300/30 w-full"></div>
                  </div>
                </div>

                {/* Map Center Pin */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="px-3 py-1.5 rounded-md bg-[#0b4f52] text-white text-[11px] font-hanken font-bold shadow-lg flex items-center gap-1.5 border border-[#e8b965]/40 mb-1">
                    <span className="material-symbols-outlined text-[#e8b965] text-[16px]">gavel</span>
                    <span>HONGYOK LAW (กมลา ภูเก็ต)</span>
                  </div>
                  <div className="w-3 h-3 rotate-45 bg-[#0b4f52] -mt-2"></div>
                </div>

                {/* Map Controls */}
                <div className="absolute bottom-3 right-3 flex flex-col gap-1 z-10">
                  <button className="w-7 h-7 rounded bg-white shadow-sm border border-[#d6dfd9] text-xs font-bold text-[#556059] flex items-center justify-center">
                    +
                  </button>
                  <button className="w-7 h-7 rounded bg-white shadow-sm border border-[#d6dfd9] text-xs font-bold text-[#556059] flex items-center justify-center">
                    -
                  </button>
                </div>
              </div>

              {/* Direct Details List */}
              <div className="p-6 space-y-4 font-hanken text-xs text-[#556059]">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#0b4f52] text-[20px] shrink-0 mt-0.5">location_on</span>
                  <div>
                    <strong className="text-[#0b4f52] block mb-0.5">ที่ตั้งสำนักงาน</strong>
                    <span>{contactInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#b58428] text-[20px] shrink-0 mt-0.5">phone_in_talk</span>
                  <div>
                    <strong className="text-[#0b4f52] block mb-0.5">เบอร์โทรศัพท์ / สายด่วน</strong>
                    <a
                      href={`tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`}
                      className="text-[#0b4f52] font-semibold hover:underline"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#2c676a] text-[20px] shrink-0 mt-0.5">mail</span>
                  <div>
                    <strong className="text-[#0b4f52] block mb-0.5">อีเมลทางการ</strong>
                    <span>{contactInfo.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#717973] text-[20px] shrink-0 mt-0.5">schedule</span>
                  <div>
                    <strong className="text-[#0b4f52] block mb-0.5">เวลาทำการ</strong>
                    <span>{contactInfo.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Messaging Channels */}
            <div className="p-6 rounded-2xl bg-white border border-[#e7e4dc] shadow-sm flex items-center justify-between">
              <div>
                <span className="font-hanken text-[11px] text-[#717973] uppercase font-bold block">LINE Official Account</span>
                <span className="font-syne text-base text-[#0b4f52] font-bold block mt-0.5">@hongyoklaw</span>
              </div>
              <a
                href="https://line.me"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-[#06c755] text-white font-hanken text-xs font-bold shadow-xs hover:bg-[#05b24c] transition-colors"
              >
                เพิ่มเพื่อน LINE
              </a>
            </div>
          </div>
        </div>

        {/* 3. THREE-STEP CONSULTATION PROCESS STRIP */}
        <div className="mt-16 pt-12 border-t border-[#e7e4dc]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="font-hanken text-xs uppercase tracking-widest text-[#b58428] font-bold block mb-1">
              INTELLECTUAL METHODOLOGY
            </span>
            <h3 className="font-syne text-2xl text-[#0b4f52] font-bold">
              ขั้นตอนการรับคำปรึกษาและประสานงานคดีความ
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white border border-[#e7e4dc] shadow-sm relative">
              <span className="font-syne text-3xl font-bold text-[#b58428]/30 absolute top-4 right-5">01</span>
              <div className="w-10 h-10 rounded-lg bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center mb-3 font-bold">
                <span className="material-symbols-outlined">assignment</span>
              </div>
              <h4 className="font-syne text-base font-bold text-[#0b4f52] mb-1">ประเมินคดีเบื้องต้นใน 24 ชม.</h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                ฝ่ายเลขานุการคดีทำการคัดกรองข้อเท็จจริงและจัดสรรทนายความผู้เชี่ยวชาญเฉพาะทางให้ตรงกับรูปคดีของท่าน
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#e7e4dc] shadow-sm relative">
              <span className="font-syne text-3xl font-bold text-[#b58428]/30 absolute top-4 right-5">02</span>
              <div className="w-10 h-10 rounded-lg bg-[#b58428]/15 text-[#b58428] flex items-center justify-center mb-3 font-bold">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <h4 className="font-syne text-base font-bold text-[#0b4f52] mb-1">คุ้มครองความลับสูงสุด (NDA)</h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                จัดทำบันทึกข้อตกลงรักษาความลับก่อนการเปิดเผยเอกสารสัญญาหรือข้อมูลเชิงพาณิชย์ที่มีความอ่อนไหวสูง
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#e7e4dc] shadow-sm relative">
              <span className="font-syne text-3xl font-bold text-[#b58428]/30 absolute top-4 right-5">03</span>
              <div className="w-10 h-10 rounded-lg bg-[#2c676a]/15 text-[#2c676a] flex items-center justify-center mb-3 font-bold">
                <span className="material-symbols-outlined">handshake</span>
              </div>
              <h4 className="font-syne text-base font-bold text-[#0b4f52] mb-1">นัดหมายเข้าพบทนายประจำสำนัก</h4>
              <p className="font-hanken text-xs text-[#556059] leading-relaxed">
                ประชุมวิเคราะห์รูปคดีและวางแผนยุทธศาสตร์ร่วมกับ Partner ณ สำนักงาน หรือผ่านระบบ Virtual Conference
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
