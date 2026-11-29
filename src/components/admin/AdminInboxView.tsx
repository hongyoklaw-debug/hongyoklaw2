import React, { useState, useEffect, useMemo } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { InquiryMessage } from '../../types';

export const AdminInboxView: React.FC = () => {
  const {
    inquiries,
    markInquiryRead,
    markInquiryUnread,
    deleteInquiry,
    addInquiryNote,
    updateInquiryStatus,
    assignInquiryLawyer,
    addInquiry
  } = useLawApp();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'pending' | 'in_progress' | 'scheduled' | 'replied' | 'closed'>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  // Active message selection
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(
    inquiries.length > 0 ? inquiries[0].id : null
  );

  // Action tab in detail pane: 'note' (บันทึกโน้ตภายใน) or 'reply' (ส่งอีเมลตอบกลับ)
  const [actionTab, setActionTab] = useState<'note' | 'reply'>('note');
  const [newNoteText, setNewNoteText] = useState('');
  const [replyText, setReplyText] = useState('');
  const [replySentSuccess, setReplySentSuccess] = useState(false);
  const [isSendingReply, setIsSendingReply] = useState(false);

  // Modal: Delete confirmation
  const [inquiryToDelete, setInquiryToDelete] = useState<InquiryMessage | null>(null);

  // Modal: Add Walk-in / Phone Client Inquiry
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newClientCompany, setNewClientCompany] = useState('');
  const [newClientCategory, setNewClientCategory] = useState('บริการรับว่าความทั่วราชอาณาจักร');
  const [newClientMessage, setNewClientMessage] = useState('');

  // Email Server Status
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
          message: 'พร้อมใช้งาน'
        });
      });
  }, []);

  // Filter inquiries
  const filteredInquiries = useMemo(() => {
    return inquiries.filter(inq => {
      // 1. Status Filter
      if (selectedStatusFilter !== 'all') {
        if (selectedStatusFilter === 'pending') {
          if (inq.status !== 'pending') return false;
        } else if (selectedStatusFilter === 'in_progress') {
          if (inq.status !== 'in_progress' && inq.status !== 'scheduled') return false;
        } else if (selectedStatusFilter === 'replied') {
          if (inq.status !== 'replied' && inq.status !== 'closed') return false;
        }
      }

      // 2. Unread only toggle
      if (showUnreadOnly && !inq.unread) {
        return false;
      }

      // 3. Category Filter
      if (selectedCategoryFilter !== 'all') {
        if (!inq.category.toLowerCase().includes(selectedCategoryFilter.toLowerCase())) {
          return false;
        }
      }

      // 4. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = inq.clientName.toLowerCase().includes(q);
        const matchPhone = inq.phone.includes(q);
        const matchEmail = inq.email.toLowerCase().includes(q);
        const matchSubject = inq.subject.toLowerCase().includes(q);
        const matchMessage = inq.message.toLowerCase().includes(q);
        const matchCompany = inq.company?.toLowerCase().includes(q);
        const matchCategory = inq.category.toLowerCase().includes(q);
        if (!matchName && !matchPhone && !matchEmail && !matchSubject && !matchMessage && !matchCompany && !matchCategory) {
          return false;
        }
      }

      return true;
    });
  }, [inquiries, selectedStatusFilter, showUnreadOnly, selectedCategoryFilter, searchQuery]);

  // Selected Inquiry Object
  const selectedInquiry = useMemo(() => {
    if (!selectedInquiryId) {
      return filteredInquiries.length > 0 ? filteredInquiries[0] : null;
    }
    const found = inquiries.find(i => i.id === selectedInquiryId);
    return found || (filteredInquiries.length > 0 ? filteredInquiries[0] : null);
  }, [inquiries, selectedInquiryId, filteredInquiries]);

  // Handle select inquiry
  const handleSelect = (inq: InquiryMessage) => {
    setSelectedInquiryId(inq.id);
    if (inq.unread) {
      markInquiryRead(inq.id);
    }
  };

  // Add internal note
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !selectedInquiry) return;
    addInquiryNote(selectedInquiry.id, newNoteText.trim(), 'เจ้าหน้าที่ฝ่ายคดี Hongyok Law');
    setNewNoteText('');
  };

  // Send reply
  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedInquiry) return;

    setIsSendingReply(true);
    setTimeout(() => {
      // Record note & set status to replied
      addInquiryNote(
        selectedInquiry.id,
        `[ส่งอีเมลตอบกลับลูกค้า] ${replyText.trim()}`,
        'ทนายหงษ์หยก ธนสิทธิ์ (Managing Partner)'
      );
      updateInquiryStatus(selectedInquiry.id, 'replied', 'ตอบกลับแล้ว');
      setIsSendingReply(false);
      setReplySentSuccess(true);
      setReplyText('');
      setTimeout(() => setReplySentSuccess(false), 3500);
    }, 600);
  };

  // Preset templates
  const handleApplyTemplate = (type: 'accept' | 'docs' | 'fees') => {
    if (!selectedInquiry) return;
    if (type === 'accept') {
      setReplyText(
        `เรียนคุณ ${selectedInquiry.clientName},\n\nสำนักกฎหมาย หงษ์หยก ลอว์ ขอขอบพระคุณที่ท่านติดต่อเข้ามา ทางเรายินดีรับเรื่องและขอนัดหมายเวลาเพื่อสอบข้อเท็จจริงทางคดีในรายละเอียด\n\nท่านสะดวกในวันจันทร์-ศุกร์ ช่วงเวลา 10:00 - 16:00 น. หรือไม่ครับ กรุณาแจ้งยืนยันวันเวลาที่สะดวกกลับมาได้ทันทีครับ\n\nด้วยความเคารพอย่างสูง,\nสำนักกฎหมาย หงษ์หยก ลอว์ (โทร. 076-608-879)`
      );
    } else if (type === 'docs') {
      setReplyText(
        `เรียนคุณ ${selectedInquiry.clientName},\n\nเพื่อให้ทางทีมทนายความสามารถตรวจสอบและวางแนวทางข้อกฎหมายได้อย่างรัดกุม ขอความกรุณาส่งเอกสารเพิ่มเติมดังต่อไปนี้:\n1. สำเนาสัญญา / ข้อตกลงที่เกี่ยวข้อง\n2. หลักฐานการชำระเงิน หรือแชตข้อความบันทึก\n3. สำเนาบัตรประชาชน / หนังสือรับรองนิติบุคคล (ถ้ามี)\n\nสามารถตอบกลับหรือส่งเอกสารมายังอีเมลนี้ได้ทันทีครับ`
      );
    } else if (type === 'fees') {
      setReplyText(
        `เรียนคุณ ${selectedInquiry.clientName},\n\nสำหรับบริการ "${selectedInquiry.category}" ทางสำนักงานขอเรียนแจ้งอัตราค่าบริการและขั้นตอนการดำเนินงานเบื้องต้น โดยเจ้าหน้าที่ฝ่ายคดีจะติดต่อกลับทางโทรศัพท์ ${selectedInquiry.phone} เพื่อชี้แจงรายละเอียดอย่างเป็นทางการครับ`
      );
    }
  };

  // Add new client inquiry (Walk-in / Phone call)
  const handleCreateNewClientInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim() || !newClientPhone.trim()) return;

    const created = addInquiry({
      clientName: newClientName.trim(),
      phone: newClientPhone.trim(),
      email: newClientEmail.trim() || 'client@hongyoklaw.com',
      company: newClientCompany.trim() || 'บุคคลธรรมดา',
      category: newClientCategory,
      message: newClientMessage.trim() || 'บันทึกคำขอรับคำปรึกษาทางโทรศัพท์ / ติดต่อเข้าพบที่สำนักงาน'
    });

    setSelectedInquiryId(created.id);
    setIsNewClientModalOpen(false);
    setNewClientName('');
    setNewClientPhone('');
    setNewClientEmail('');
    setNewClientCompany('');
    setNewClientMessage('');
  };

  // Status Counts
  const countPending = inquiries.filter(i => i.status === 'pending').length;
  const countInProgress = inquiries.filter(i => i.status === 'in_progress' || i.status === 'scheduled').length;
  const countReplied = inquiries.filter(i => i.status === 'replied' || i.status === 'closed').length;
  const countTotal = inquiries.length;
  const countUnread = inquiries.filter(i => i.unread).length;

  // Status badge styling helper
  const getStatusBadge = (status: InquiryMessage['status']) => {
    switch (status) {
      case 'pending':
        return {
          bg: 'bg-rose-50 border-rose-200 text-rose-700',
          dot: 'bg-rose-500',
          text: 'รอเปิดตรวจ'
        };
      case 'in_progress':
        return {
          bg: 'bg-amber-50 border-amber-200 text-amber-700',
          dot: 'bg-amber-500',
          text: 'กำลังติดต่อกลับ'
        };
      case 'scheduled':
        return {
          bg: 'bg-sky-50 border-sky-200 text-sky-700',
          dot: 'bg-sky-500',
          text: 'นัดหมายแล้ว'
        };
      case 'replied':
        return {
          bg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
          dot: 'bg-emerald-500',
          text: 'ตอบกลับแล้ว'
        };
      case 'closed':
        return {
          bg: 'bg-gray-100 border-gray-200 text-gray-700',
          dot: 'bg-gray-500',
          text: 'ปิดการสนทนา'
        };
      default:
        return {
          bg: 'bg-gray-50 border-gray-200 text-gray-600',
          dot: 'bg-gray-400',
          text: 'ทั่วไป'
        };
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-[#faf8f2] min-h-screen">
      {/* ============================================================ */}
      {/* 1. PAGE HEADER & QUICK ACTION BUTTONS                         */}
      {/* ============================================================ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e7e4dc]">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#0b4f52] flex items-center justify-center text-white shadow-xs">
              <span className="material-symbols-outlined text-[24px] text-[#efbf6a]">mail</span>
            </div>
            <div>
              <h1 className="font-syne text-xl sm:text-2xl font-bold text-[#0b4f52]">
                กล่องข้อความติดต่อ &amp; คำขอปรึกษาคดี
              </h1>
              <p className="font-hanken text-xs text-[#717973] mt-0.5">
                รวบรวมคำขอปรึกษาทางกฎหมายจากหน้าเว็บไซต์ ติดตามสถานะและติดต่อกลับลูกความได้อย่างสะดวกรวดเร็ว
              </p>
            </div>
          </div>
        </div>

        {/* Action Button: Add Walk-in / Phone Client */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsNewClientModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-syne font-bold shadow-xs hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">person_add</span>
            <span>+ บันทึกลูกความใหม่</span>
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. SUMMARY FILTER CARDS (4 กล่องสถานะ คลิกเพื่อกรองได้ทันที)      */}
      {/* ============================================================ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: รอติดต่อกลับ (Pending) */}
        <button
          type="button"
          onClick={() => {
            setSelectedStatusFilter(selectedStatusFilter === 'pending' ? 'all' : 'pending');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedStatusFilter === 'pending'
              ? 'bg-rose-50 border-rose-400 shadow-md ring-2 ring-rose-300'
              : 'bg-white border-[#e7e4dc] hover:border-rose-300 hover:bg-rose-50/40 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-[#717973]">รอติดต่อกลับ</span>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-syne text-2xl sm:text-3xl font-bold text-rose-600">
              {countPending}
            </span>
            <span className="text-[11px] text-[#717973]">เคส</span>
          </div>
          <p className="text-[11px] text-rose-700/80 mt-1 truncate">
            {countPending > 0 ? 'ต้องเปิดตรวจและติดต่อกลับ' : 'ไม่มีเคสค้าง'}
          </p>
        </button>

        {/* Card 2: กำลังประสานงาน / นัดหมาย (In Progress) */}
        <button
          type="button"
          onClick={() => {
            setSelectedStatusFilter(selectedStatusFilter === 'in_progress' ? 'all' : 'in_progress');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedStatusFilter === 'in_progress'
              ? 'bg-amber-50 border-amber-400 shadow-md ring-2 ring-amber-300'
              : 'bg-white border-[#e7e4dc] hover:border-amber-300 hover:bg-amber-50/40 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-[#717973]">กำลังประสาน / นัดหมาย</span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-syne text-2xl sm:text-3xl font-bold text-amber-600">
              {countInProgress}
            </span>
            <span className="text-[11px] text-[#717973]">เคส</span>
          </div>
          <p className="text-[11px] text-amber-700/80 mt-1 truncate">
            อยู่ระหว่างพูดคุยหรือนัดพบทนาย
          </p>
        </button>

        {/* Card 3: ตอบแล้ว / ปิดเรื่องแล้ว (Completed) */}
        <button
          type="button"
          onClick={() => {
            setSelectedStatusFilter(selectedStatusFilter === 'replied' ? 'all' : 'replied');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedStatusFilter === 'replied'
              ? 'bg-emerald-50 border-emerald-400 shadow-md ring-2 ring-emerald-300'
              : 'bg-white border-[#e7e4dc] hover:border-emerald-300 hover:bg-emerald-50/40 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-[#717973]">ตอบกลับแล้ว</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-syne text-2xl sm:text-3xl font-bold text-emerald-600">
              {countReplied}
            </span>
            <span className="text-[11px] text-[#717973]">เคส</span>
          </div>
          <p className="text-[11px] text-emerald-700/80 mt-1 truncate">
            ตอบทางอีเมล/โทรศัพท์เรียบร้อย
          </p>
        </button>

        {/* Card 4: ทั้งหมด (All Messages) */}
        <button
          type="button"
          onClick={() => {
            setSelectedStatusFilter('all');
            setSelectedCategoryFilter('all');
            setShowUnreadOnly(false);
            setSearchQuery('');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedStatusFilter === 'all' && selectedCategoryFilter === 'all' && !showUnreadOnly && !searchQuery
              ? 'bg-[#0b4f52] text-white border-[#0b4f52] shadow-md ring-2 ring-[#efbf6a]/60'
              : 'bg-white border-[#e7e4dc] hover:border-[#0b4f52] shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-xs font-semibold ${selectedStatusFilter === 'all' && selectedCategoryFilter === 'all' && !showUnreadOnly && !searchQuery ? 'text-[#efbf6a]' : 'text-[#717973]'}`}>
              ข้อความทั้งหมด
            </span>
            <span className="material-symbols-outlined text-[18px]">folder</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`font-syne text-2xl sm:text-3xl font-bold ${selectedStatusFilter === 'all' && selectedCategoryFilter === 'all' && !showUnreadOnly && !searchQuery ? 'text-white' : 'text-[#0b4f52]'}`}>
              {countTotal}
            </span>
            <span className={`text-[11px] ${selectedStatusFilter === 'all' && selectedCategoryFilter === 'all' && !showUnreadOnly && !searchQuery ? 'text-white/80' : 'text-[#717973]'}`}>
              ข้อความ
            </span>
          </div>
          <p className={`text-[11px] mt-1 truncate ${selectedStatusFilter === 'all' && selectedCategoryFilter === 'all' && !showUnreadOnly && !searchQuery ? 'text-white/70' : 'text-[#717973]'}`}>
            ยังไม่ได้เปิดอ่าน {countUnread} ข้อความ
          </p>
        </button>
      </div>

      {/* ============================================================ */}
      {/* 3. SEARCH & CATEGORY FILTER ROW                               */}
      {/* ============================================================ */}
      <div className="bg-white rounded-2xl border border-[#e7e4dc] p-4 shadow-xs space-y-3">
        {/* Search input + unread toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#717973] text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อลูกค้า, เบอร์โทรศัพท์, บริษัท หรือข้อความเรื่องคดี..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/30"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Toggle: Unread Only */}
            <label className="flex items-center gap-2 text-xs font-semibold text-[#556059] cursor-pointer">
              <input
                type="checkbox"
                checked={showUnreadOnly}
                onChange={e => setShowUnreadOnly(e.target.checked)}
                className="w-4 h-4 rounded text-[#0b4f52] border-[#d6dfd9] focus:ring-0 cursor-pointer"
              />
              <span>เฉพาะที่ยังไม่อ่าน ({countUnread})</span>
            </label>

            {/* Clear all filters */}
            {(selectedStatusFilter !== 'all' || selectedCategoryFilter !== 'all' || showUnreadOnly || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedStatusFilter('all');
                  setSelectedCategoryFilter('all');
                  setShowUnreadOnly(false);
                  setSearchQuery('');
                }}
                className="text-xs text-rose-600 hover:underline font-semibold"
              >
                ล้างตัวกรอง
              </button>
            )}
          </div>
        </div>

        {/* Category Pills (ชิปหมวดหมู่งานกฎหมาย กดง่าย) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
          <span className="text-[11px] font-bold text-[#717973] shrink-0 mr-1">หมวดหมู่งาน:</span>
          {[
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'รับรองเอกสาร', label: 'รับรองเอกสาร (Notarial)' },
            { id: 'ว่าความ', label: 'บริการรับว่าความ' },
            { id: 'สัญญา', label: 'สัญญาธุรกิจ M&A' },
            { id: 'มรดก', label: 'คดีมรดก & พินัยกรรม' },
            { id: 'อาญา', label: 'คดีอาญา & ประกันตัว' },
            { id: 'แพ่ง', label: 'คดีแพ่ง & การค้า' }
          ].map(cat => {
            const isSelected = selectedCategoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryFilter(cat.id)}
                className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#0b4f52] text-white shadow-2xs'
                    : 'bg-[#faf8f2] text-[#556059] hover:bg-[#eef2ef] border border-[#e7e4dc]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. MAIN TWO-COLUMN INBOX WORKSPACE                           */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ------------------------------------------------------------ */}
        {/* LEFT COLUMN: LIST OF INQUIRIES (5 Cols)                      */}
        {/* ------------------------------------------------------------ */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#e7e4dc] shadow-xs overflow-hidden flex flex-col">
          {/* Header of list */}
          <div className="p-3.5 bg-[#faf8f2] border-b border-[#e7e4dc] flex items-center justify-between text-xs">
            <span className="font-bold text-[#0b4f52]">
              พบ <strong>{filteredInquiries.length}</strong> รายการ
            </span>
            <span className="text-[11px] text-[#717973]">คลิกรายการเพื่อเปิดดูรายละเอียด</span>
          </div>

          {/* Cards List */}
          <div className="divide-y divide-[#f0eee8] overflow-y-auto max-h-[750px]">
            {filteredInquiries.length === 0 ? (
              <div className="py-20 text-center text-[#717973] space-y-2">
                <span className="material-symbols-outlined text-[48px] text-gray-300">
                  inbox_customize
                </span>
                <p className="text-sm font-semibold text-[#1b1c19]">ไม่พบข้อความตามเงื่อนไข</p>
                <p className="text-xs text-[#717973]">
                  ลองเปลี่ยนคำค้นหา หรือกด "ล้างตัวกรอง" เพื่อดูข้อความทั้งหมด
                </p>
              </div>
            ) : (
              filteredInquiries.map(inq => {
                const isSelected = selectedInquiry?.id === inq.id;
                const statusInfo = getStatusBadge(inq.status);

                return (
                  <div
                    key={inq.id}
                    onClick={() => handleSelect(inq)}
                    className={`p-4 cursor-pointer transition-all duration-150 relative ${
                      isSelected
                        ? 'bg-[#f4f7f5] border-l-4 border-l-[#0b4f52] shadow-2xs'
                        : 'hover:bg-[#faf8f2]'
                    }`}
                  >
                    {/* Top Row: Client Name + Time */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 truncate">
                        {inq.unread && (
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 ring-2 ring-rose-200"
                            title="ยังไม่ได้เปิดอ่าน"
                          ></span>
                        )}
                        <h4
                          className={`text-sm truncate ${
                            inq.unread ? 'font-bold text-[#0b4f52]' : 'font-semibold text-[#1b1c19]'
                          }`}
                        >
                          {inq.clientName}
                        </h4>
                      </div>
                      <span className="text-[11px] text-[#717973] shrink-0 font-hanken">
                        {inq.receivedTime}
                      </span>
                    </div>

                    {/* Phone & Company Row */}
                    <div className="flex items-center justify-between text-xs text-[#556059] mb-2 font-hanken">
                      <div className="flex items-center gap-1.5 font-bold text-[#0b4f52]">
                        <span className="material-symbols-outlined text-[15px] text-[#0b4f52]">call</span>
                        <span>{inq.phone}</span>
                      </div>
                      <span className="text-[11px] text-[#717973] truncate max-w-[130px]">
                        {inq.company || 'บุคคลธรรมดา'}
                      </span>
                    </div>

                    {/* Subject Line */}
                    <p
                      className={`text-xs mb-1.5 line-clamp-1 ${
                        inq.unread ? 'font-bold text-[#1b1c19]' : 'text-[#444746]'
                      }`}
                    >
                      {inq.subject}
                    </p>

                    {/* Message Preview snippet */}
                    <p className="text-[11px] text-[#717973] line-clamp-2 leading-relaxed mb-3">
                      {inq.message}
                    </p>

                    {/* Bottom Row: Category Chip & Status Badge */}
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#f0eee8]/70 text-[10px]">
                      <span className="px-2 py-0.5 rounded-md bg-[#faf8f2] text-[#556059] border border-[#e7e4dc] truncate max-w-[170px]">
                        {inq.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-semibold ${statusInfo.bg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                        <span>{statusInfo.text}</span>
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* RIGHT COLUMN: DETAIL VIEW & ACTIONS (7 Cols)                 */}
        {/* ------------------------------------------------------------ */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e7e4dc] shadow-xs p-6 space-y-6">
          {selectedInquiry ? (
            <>
              {/* Top Contact Action Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#e7e4dc]">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center font-bold text-lg">
                      {selectedInquiry.clientName.charAt(0) || 'ล'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-syne text-xl font-bold text-[#0b4f52]">
                          {selectedInquiry.clientName}
                        </h2>
                        {selectedInquiry.unread && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold">
                            ยังไม่อ่าน
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#717973] mt-0.5">
                        {selectedInquiry.company || 'บุคคลธรรมดา'} • ได้รับเมื่อ {selectedInquiry.receivedAt} ({selectedInquiry.receivedTime})
                      </p>
                    </div>
                  </div>
                </div>

                {/* Big Action Buttons: Call & Email */}
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
                    title="กดโทรออกทันที"
                  >
                    <span className="material-symbols-outlined text-[17px]">call</span>
                    <span>โทรหาลูกค้า</span>
                  </a>

                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="px-3 py-2 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    title="ส่งอีเมลหาลูกค้า"
                  >
                    <span className="material-symbols-outlined text-[17px]">mail</span>
                    <span className="hidden sm:inline">อีเมล</span>
                  </a>

                  <button
                    onClick={() => setInquiryToDelete(selectedInquiry)}
                    className="p-2 text-[#717973] hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                    title="ลบข้อความนี้"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              </div>

              {/* 1-Click Status Bar (เปลี่ยนสถานะคดีได้ง่ายๆ ใน 1 คลิก) */}
              <div className="p-3.5 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0b4f52]">เปลี่ยนสถานะการติดตามคดี:</span>
                  <span className="text-[11px] text-[#717973]">คลิกปุ่มเพื่ออัปเดตสถานะทันที</span>
                </div>

                <div className="flex items-center gap-2 flex-wrap text-xs">
                  {[
                    { id: 'pending', label: '⚪ รอเปิดตรวจ' },
                    { id: 'in_progress', label: '🟠 กำลังติดต่อกลับ' },
                    { id: 'scheduled', label: '🔵 นัดพบทนายแล้ว' },
                    { id: 'replied', label: '🟢 ตอบกลับแล้ว' },
                    { id: 'closed', label: '⚫ ปิดเรื่อง' }
                  ].map(st => {
                    const isActive = selectedInquiry.status === st.id;
                    return (
                      <button
                        key={st.id}
                        onClick={() =>
                          updateInquiryStatus(selectedInquiry.id, st.id as InquiryMessage['status'])
                        }
                        className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#0b4f52] text-white shadow-xs scale-102 ring-2 ring-[#efbf6a]'
                            : 'bg-white text-[#556059] border border-[#d6dfd9] hover:bg-[#eef2ef]'
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Contact Info & Assigned Attorney */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs p-4 rounded-xl bg-white border border-[#e7e4dc]">
                <div>
                  <span className="text-[#717973] block text-[11px]">เบอร์โทรศัพท์:</span>
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="text-[#0b4f52] font-bold text-sm underline mt-0.5 inline-block"
                  >
                    {selectedInquiry.phone}
                  </a>
                </div>

                <div>
                  <span className="text-[#717973] block text-[11px]">อีเมล:</span>
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="text-[#0b4f52] text-xs underline mt-0.5 inline-block"
                  >
                    {selectedInquiry.email}
                  </a>
                </div>

                <div>
                  <span className="text-[#717973] block text-[11px]">หมวดหมู่บริการ:</span>
                  <strong className="text-[#1b1c19] text-xs mt-0.5 block">
                    {selectedInquiry.category}
                  </strong>
                </div>

                <div>
                  <span className="text-[#717973] block text-[11px]">ทนายความผู้รับผิดชอบ:</span>
                  <select
                    value={selectedInquiry.assignedLawyer}
                    onChange={e => assignInquiryLawyer(selectedInquiry.id, e.target.value)}
                    className="mt-1 w-full bg-[#faf8f2] border border-[#d6dfd9] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#0b4f52] focus:bg-white focus:outline-none"
                  >
                    <option value="นายหงษ์หยก ธนสิทธิ์ (Managing Partner)">
                      ทนายหงษ์หยก ธนสิทธิ์ (Managing Partner)
                    </option>
                    <option value="ดร. กรกนก รัตนสุวรรณ (Partner M&A)">
                      ดร. กรกนก รัตนสุวรรณ (Partner M&A)
                    </option>
                    <option value="ทนายเกียรติศักดิ์ วงศ์พิสิฐ (หัวหน้าแผนกคดีความ)">
                      ทนายเกียรติศักดิ์ วงศ์พิสิฐ (แผนกคดีความ)
                    </option>
                    <option value="ทนายวรภัทร ชลธิชา (แผนกแรงงานและมรดก)">
                      ทนายวรภัทร ชลธิชา (แรงงาน &amp; มรดก)
                    </option>
                  </select>
                </div>
              </div>

              {/* Message Content (รายละเอียดข้อเท็จจริง) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
                    หัวข้อเรื่อง: {selectedInquiry.subject}
                  </h3>
                  {selectedInquiry.urgency === 'urgent' && (
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">
                      ด่วนมาก (Urgent)
                    </span>
                  )}
                </div>

                <div className="p-5 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] text-sm text-[#1b1c19] leading-relaxed whitespace-pre-wrap">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Attachments if any */}
              {selectedInquiry.attachments && selectedInquiry.attachments.length > 0 && (
                <div className="p-3.5 rounded-xl bg-[#f0f4f2] border border-[#d6dfd9] space-y-2">
                  <span className="text-xs font-bold text-[#0b4f52] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">attach_file</span>
                    ไฟล์เอกสารแนบ ({selectedInquiry.attachments.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedInquiry.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#d6dfd9] text-xs flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[16px] text-red-500">
                          picture_as_pdf
                        </span>
                        <span className="font-semibold text-[#1b1c19]">{file.name}</span>
                        <span className="text-[10px] text-[#717973]">({file.size})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Tabs: [ 📝 บันทึกโน้ตภายใน ] VS [ ✉️ ส่งอีเมลตอบกลับ ] */}
              <div className="pt-4 border-t border-[#e7e4dc] space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e7e4dc]">
                  <button
                    onClick={() => setActionTab('note')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                      actionTab === 'note'
                        ? 'border-[#0b4f52] text-[#0b4f52]'
                        : 'border-transparent text-[#717973] hover:text-[#1b1c19]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">edit_note</span>
                    <span>บันทึกโน้ตภายในสำนักงาน</span>
                  </button>

                  <button
                    onClick={() => setActionTab('reply')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                      actionTab === 'reply'
                        ? 'border-[#0b4f52] text-[#0b4f52]'
                        : 'border-transparent text-[#717973] hover:text-[#1b1c19]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">reply</span>
                    <span>ส่งอีเมลตอบกลับลูกค้า</span>
                  </button>
                </div>

                {/* Tab 1: Internal Note */}
                {actionTab === 'note' && (
                  <div className="space-y-3 animate-fade-in">
                    {/* Previous notes */}
                    {selectedInquiry.internalNotes && selectedInquiry.internalNotes.length > 0 ? (
                      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                        {selectedInquiry.internalNotes.map((note, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between text-[#717973]">
                              <strong className="text-[#0b4f52]">{note.author}</strong>
                              <span className="text-[10px]">{note.time}</span>
                            </div>
                            <p className="text-[#1b1c19] leading-relaxed">{note.text}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#717973] italic">
                        ยังไม่มีบันทึกโน้ตภายใน คุณสามารถพิมพ์บันทึกผลการโทรคุยหรือนัดหมายไว้ด้านล่างได้เลย
                      </p>
                    )}

                    {/* New Note Form */}
                    <form onSubmit={handleAddNote} className="space-y-2">
                      <textarea
                        rows={3}
                        value={newNoteText}
                        onChange={e => setNewNoteText(e.target.value)}
                        placeholder="พิมพ์บันทึกการคุยงาน เช่น 'โทรคุยแล้ว ลูกค้าจะเข้ามาเซ็นสัญญาบ่ายวันพฤหัส'..."
                        className="w-full p-3 rounded-xl bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/30"
                      ></textarea>
                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={!newNoteText.trim()}
                          className="px-4 py-2 rounded-xl bg-[#0b4f52] hover:bg-[#083e40] disabled:opacity-40 text-white text-xs font-bold shadow-xs cursor-pointer"
                        >
                          บันทึกโน้ต
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Tab 2: Email Reply */}
                {actionTab === 'reply' && (
                  <div className="space-y-3 animate-fade-in">
                    {replySentSuccess && (
                      <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">check_circle</span>
                        <span>ส่งอีเมลตอบกลับไปยัง {selectedInquiry.email} เรียบร้อยแล้ว</span>
                      </div>
                    )}

                    {/* Template shortcuts */}
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span className="text-[11px] text-[#717973]">ข้อความสำเร็จรูป:</span>
                      <button
                        type="button"
                        onClick={() => handleApplyTemplate('accept')}
                        className="px-2.5 py-1 rounded-lg bg-[#faf8f2] hover:bg-[#eef2ef] border border-[#d6dfd9] text-[11px] font-semibold text-[#0b4f52]"
                      >
                        + ตอบรับนัดหมาย
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyTemplate('docs')}
                        className="px-2.5 py-1 rounded-lg bg-[#faf8f2] hover:bg-[#eef2ef] border border-[#d6dfd9] text-[11px] font-semibold text-[#0b4f52]"
                      >
                        + ขอเอกสารเพิ่ม
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyTemplate('fees')}
                        className="px-2.5 py-1 rounded-lg bg-[#faf8f2] hover:bg-[#eef2ef] border border-[#d6dfd9] text-[11px] font-semibold text-[#0b4f52]"
                      >
                        + แจ้งค่าบริการ
                      </button>
                    </div>

                    <form onSubmit={handleSendReply} className="space-y-2">
                      <textarea
                        rows={5}
                        value={replyText}
                        onChange={e => setReplyText(e.target.value)}
                        placeholder="พิมพ์ข้อความตอบกลับอย่างเป็นทางการถึงลูกความ..."
                        className="w-full p-3 rounded-xl bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/30"
                      ></textarea>

                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-[#717973]">
                          ส่งในนาม: <strong>สำนักกฎหมาย หงษ์หยก ลอว์</strong> ({selectedInquiry.email})
                        </span>
                        <button
                          type="submit"
                          disabled={isSendingReply || !replyText.trim()}
                          className="px-5 py-2 rounded-xl bg-[#0b4f52] hover:bg-[#083e40] disabled:opacity-40 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px] text-[#efbf6a]">send</span>
                          <span>{isSendingReply ? 'กำลังส่ง...' : 'ส่งอีเมลตอบกลับ'}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="py-32 text-center text-[#717973] space-y-2">
              <span className="material-symbols-outlined text-[56px] text-gray-300">
                touch_app
              </span>
              <p className="text-sm font-semibold">กรุณาเลือกข้อความจากรายการด้านซ้าย</p>
              <p className="text-xs text-gray-400">
                เพื่อดูรายละเอียดทั้งหมด บันทึกโน้ต หรือส่งอีเมลตอบกลับลูกความ
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 5. MODAL: ADD NEW CLIENT / INTAKE (บันทึกลูกความใหม่)          */}
      {/* ============================================================ */}
      {isNewClientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#e7e4dc] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-[#0b4f52]">
                  person_add
                </span>
                <h3 className="font-syne text-base font-bold text-[#0b4f52]">
                  บันทึกข้อมูลลูกความใหม่ (Walk-in / โทรศัพท์)
                </h3>
              </div>
              <button
                onClick={() => setIsNewClientModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateNewClientInquiry} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[#556059] block font-semibold mb-1">
                    ชื่อ-นามสกุล ผู้ติดต่อ <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newClientName}
                    onChange={e => setNewClientName(e.target.value)}
                    placeholder="เช่น คุณกานต์ พิพัฒน์"
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[#556059] block font-semibold mb-1">
                    เบอร์โทรศัพท์ <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={newClientPhone}
                    onChange={e => setNewClientPhone(e.target.value)}
                    placeholder="เช่น 081-234-5678"
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[#556059] block font-semibold mb-1">
                    อีเมล (ถ้ามี)
                  </label>
                  <input
                    type="email"
                    value={newClientEmail}
                    onChange={e => setNewClientEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[#556059] block font-semibold mb-1">
                    บริษัท / องค์กร
                  </label>
                  <input
                    type="text"
                    value={newClientCompany}
                    onChange={e => setNewClientCompany(e.target.value)}
                    placeholder="บุคคลธรรมดา หรือชื่อบริษัท"
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#556059] block font-semibold mb-1">
                  หมวดหมู่บริการทางกฎหมาย
                </label>
                <select
                  value={newClientCategory}
                  onChange={e => setNewClientCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-semibold text-[#0b4f52] focus:bg-white focus:outline-none"
                >
                  <option value="บริการรับว่าความทั่วราชอาณาจักร (Litigation)">
                    บริการรับว่าความทั่วราชอาณาจักร (Litigation)
                  </option>
                  <option value="ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services Attorney)">
                    ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services)
                  </option>
                  <option value="สัญญาธุรกิจ M&A และองค์กร">
                    สัญญาธุรกิจ M&amp;A และองค์กร
                  </option>
                  <option value="คดีมรดก พินัยกรรม และครอบครัว">
                    คดีมรดก พินัยกรรม และครอบครัว
                  </option>
                  <option value="คดีที่ดินและอสังหาริมทรัพย์">
                    คดีที่ดินและอสังหาริมทรัพย์
                  </option>
                  <option value="คดีอาญาและประกันตัว">
                    คดีอาญาและประกันตัว
                  </option>
                  <option value="คดีแพ่งและการค้า">
                    คดีแพ่งและการค้า
                  </option>
                </select>
              </div>

              <div>
                <label className="text-[#556059] block font-semibold mb-1">
                  รายละเอียดข้อเท็จจริงและความประสงค์
                </label>
                <textarea
                  rows={4}
                  value={newClientMessage}
                  onChange={e => setNewClientMessage(e.target.value)}
                  placeholder="จดบันทึกสรุปข้อเท็จจริงเบื้องต้นของลูกความ..."
                  className="w-full p-3 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs focus:bg-white focus:outline-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f0eee8]">
                <button
                  type="button"
                  onClick={() => setIsNewClientModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#d6dfd9] text-xs font-semibold text-[#556059] cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 6. MODAL: DELETE CONFIRMATION                                */}
      {/* ============================================================ */}
      {inquiryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-[#e7e4dc] space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[28px]">delete</span>
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-syne text-base font-bold text-[#1b1c19]">
                ยืนยันการลบข้อความ
              </h3>
              <p className="text-xs text-[#556059] leading-relaxed">
                คุณต้องการลบข้อความจาก <strong>"{inquiryToDelete.clientName}"</strong> (เรื่อง:{' '}
                {inquiryToDelete.subject}) ออกจากระบบใช่หรือไม่?
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setInquiryToDelete(null)}
                className="px-4 py-2 rounded-lg border border-[#d6dfd9] text-xs font-semibold text-[#556059] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteInquiry(inquiryToDelete.id);
                    if (selectedInquiryId === inquiryToDelete.id) {
                      setSelectedInquiryId(null);
                    }
                  } catch (err) {
                    console.error('Delete inquiry error:', err);
                  } finally {
                    setInquiryToDelete(null);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer"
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
