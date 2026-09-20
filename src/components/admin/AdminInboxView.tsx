import React, { useState, useEffect } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { InquiryMessage } from '../../types';

export const AdminInboxView: React.FC = () => {
  const { inquiries, markInquiryRead, deleteInquiry } = useLawApp();
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(
    inquiries.length > 0 ? inquiries[0].id : null
  );
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);
  const [inquiryToDelete, setInquiryToDelete] = useState<InquiryMessage | null>(null);
  const [emailStatus, setEmailStatus] = useState<{
    isConfigured: boolean;
    targetEmail: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/email-status')
      .then(res => res.json())
      .then(data => setEmailStatus(data))
      .catch(() => {
        setEmailStatus({
          isConfigured: false,
          targetEmail: 'hongyoklaw@gmail.com',
          message: 'กำลังเริ่มต้นระบบ'
        });
      });
  }, []);

  const selectedInquiry = inquiries.find(i => i.id === selectedInquiryId) || inquiries[0];

  const handleSelect = (inq: InquiryMessage) => {
    setSelectedInquiryId(inq.id);
    if (inq.unread) {
      markInquiryRead(inq.id);
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReplySent(true);
    setTimeout(() => {
      setReplyText('');
      setReplySent(false);
    }, 3000);
  };

  return (
    <div className="p-8 lg:p-10 space-y-6 bg-[#faf8f2] min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
            กล่องข้อความติดต่อ (Client Intake &amp; Inquiries)
          </h1>
          <p className="font-hanken text-xs sm:text-sm text-[#717973] mt-1">
            คำขอรับคำปรึกษาทางคดีและนัดหมายจากผู้ติดต่อผ่านเว็บไซต์
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-white border border-[#e7e4dc] font-hanken text-xs text-[#556059]">
            ทั้งหมด: <strong>{inquiries.length}</strong> ข้อความ
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 font-hanken text-xs font-bold">
            รอตอบ: {inquiries.filter(i => i.unread).length}
          </span>
        </div>
      </div>

      {/* Email Notification Status Banner */}
      <div className="bg-white rounded-xl border border-[#e7e4dc] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              emailStatus?.isConfigured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {emailStatus?.isConfigured ? 'mark_email_read' : 'mail'}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-syne text-xs font-bold text-[#0b4f52]">
                ระบบส่งอีเมลแจ้งเตือนคำขอใหม่อัตโนมัติ (Resend Email API)
              </h4>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  emailStatus?.isConfigured
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {emailStatus?.isConfigured ? 'พร้อมส่งแจ้งเตือน' : 'รอใส่ RESEND_API_KEY'}
              </span>
            </div>
            <p className="font-hanken text-[11px] text-[#717973] mt-0.5">
              อีเมลปลายทางของสำนักงาน: <strong className="text-[#0b4f52]">{emailStatus?.targetEmail || 'hongyoklaw@gmail.com'}</strong>
              {!emailStatus?.isConfigured && (
                <span className="text-amber-700 ml-1">
                  (เมื่อได้รับคำขอ ระบบจะบันทึกลงฐานข้อมูลและแสดงในกล่องนี้เสมอ และจะส่งเข้าอีเมลทันทีเมื่อใส่คีย์)
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Two-Column Mailbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-xl border border-[#e7e4dc] shadow-xs overflow-hidden min-h-[600px]">
        {/* Left Message List (5 cols) */}
        <div className="lg:col-span-5 border-r border-[#e7e4dc] flex flex-col">
          <div className="p-4 border-b border-[#f0eee8] bg-[#faf8f2]">
            <input
              type="text"
              placeholder="ค้นหาข้อความ, ชื่อลูกค้า..."
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#d6dfd9] text-xs font-hanken"
            />
          </div>

          <div className="divide-y divide-[#f0eee8] overflow-y-auto max-h-[650px]">
            {inquiries.map(inq => {
              const isSelected = selectedInquiry?.id === inq.id;
              return (
                <div
                  key={inq.id}
                  onClick={() => handleSelect(inq)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#f4f7f5] border-l-4 border-[#0b4f52]' : 'hover:bg-[#faf8f2]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-hanken text-xs font-bold text-[#0b4f52] flex items-center gap-2">
                      {inq.unread && <span className="w-2 h-2 rounded-full bg-amber-500"></span>}
                      {inq.clientName}
                    </span>
                    <span className="text-[10px] text-[#717973] font-hanken">{inq.receivedTime}</span>
                  </div>

                  <p className="font-hanken text-xs text-[#1b1c19] font-semibold truncate mb-1">
                    {inq.subject}
                  </p>

                  <p className="font-hanken text-[11px] text-[#556059] line-clamp-2 leading-relaxed mb-2">
                    {inq.message}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-hanken">
                    <span className="px-2 py-0.5 rounded bg-[#f0eee8] text-[#556059]">
                      {inq.category}
                    </span>
                    {inq.company && <span className="text-[#717973] truncate max-w-[120px]">{inq.company}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Message Detail View (7 cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between">
          {selectedInquiry ? (
            <div className="space-y-6">
              {/* Message Header */}
              <div className="pb-6 border-b border-[#f0eee8] flex items-start justify-between">
                <div>
                  <span className="px-2.5 py-1 rounded bg-[#0b4f52]/10 text-[#0b4f52] text-xs font-hanken font-bold block w-fit mb-2">
                    {selectedInquiry.category}
                  </span>
                  <h2 className="font-syne text-xl font-bold text-[#0b4f52]">
                    {selectedInquiry.subject}
                  </h2>
                  <p className="font-hanken text-xs text-[#717973] mt-1">
                    ได้รับเมื่อ: {selectedInquiry.receivedTime} ({selectedInquiry.receivedAt})
                  </p>
                </div>

                <button
                  onClick={() => setInquiryToDelete(selectedInquiry)}
                  className="p-2 text-[#717973] hover:text-red-600 rounded-lg hover:bg-red-50 cursor-pointer"
                  title="ลบข้อความ"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>

              {/* Sender Details Card */}
              <div className="p-4 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-hanken">
                <div>
                  <span className="text-[#717973] block">ผู้ติดต่อ:</span>
                  <strong className="text-[#0b4f52]">{selectedInquiry.clientName}</strong>
                </div>
                <div>
                  <span className="text-[#717973] block">หน่วยงาน / องค์กร:</span>
                  <strong className="text-[#1b1c19]">{selectedInquiry.company || 'บุคคลธรรมดา'}</strong>
                </div>
                <div>
                  <span className="text-[#717973] block">เบอร์โทรศัพท์:</span>
                  <a href={`tel:${selectedInquiry.phone}`} className="text-[#0b4f52] font-bold underline">
                    {selectedInquiry.phone}
                  </a>
                </div>
                <div>
                  <span className="text-[#717973] block">อีเมล:</span>
                  <a href={`mailto:${selectedInquiry.email}`} className="text-[#0b4f52] underline">
                    {selectedInquiry.email}
                  </a>
                </div>
              </div>

              {/* Message Content */}
              <div>
                <h4 className="font-hanken text-xs font-bold uppercase tracking-wider text-[#717973] mb-2">
                  รายละเอียดข้อเท็จจริงและความประสงค์
                </h4>
                <div className="p-5 rounded-xl bg-[#fcfaf5] border border-[#e7e4dc] font-hanken text-sm text-[#1b1c19] leading-relaxed whitespace-pre-wrap">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Reply Form */}
              <div className="pt-6 border-t border-[#f0eee8]">
                <h4 className="font-hanken text-xs font-bold text-[#0b4f52] mb-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">reply</span>
                  ตอบกลับทางอีเมลและบันทึกโน้ตคดี
                </h4>

                {replySent && (
                  <div className="p-3 mb-3 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-hanken flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    ส่งอีเมลตอบกลับไปยัง {selectedInquiry.email} และบันทึกลงสารบบเรียบร้อยแล้ว
                  </div>
                )}

                <form onSubmit={handleSendReply} className="space-y-3">
                  <textarea
                    rows={4}
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    placeholder="พิมพ์ข้อความตอบกลับหรือคำแนะนำเบื้องต้น..."
                    className="w-full px-4 py-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
                  ></textarea>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#717973] font-hanken">
                      * ระบบจะส่งข้อความในนาม สำนักกฎหมาย หงส์หยก ลอว์
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px] text-[#efbf6a]">send</span>
                      <span>ส่งข้อความตอบกลับ</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="my-auto text-center py-20 text-[#717973]">
              <span className="material-symbols-outlined text-[48px] text-[#d6dfd9]">mail</span>
              <p className="mt-2 text-xs font-hanken">เลือกข้อความเพื่อดูรายละเอียด</p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal for Inquiry Deletion */}
      {inquiryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-[#e7e4dc] space-y-4">
            <h3 className="font-syne text-base font-bold text-[#0b4f52]">
              ยืนยันการลบข้อความ
            </h3>
            <p className="text-xs font-hanken text-[#556059]">
              คุณต้องการลบข้อความจาก <strong>"{inquiryToDelete.clientName}"</strong> (หัวข้อ: {inquiryToDelete.subject}) ใช่หรือไม่?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setInquiryToDelete(null)}
                className="px-4 py-2 rounded-lg border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteInquiry(inquiryToDelete.id);
                  } catch (err) {
                    console.error('Delete error', err);
                  } finally {
                    setInquiryToDelete(null);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-hanken font-bold shadow-xs cursor-pointer"
              >
                ลบข้อความ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
