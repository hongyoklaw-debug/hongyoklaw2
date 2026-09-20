import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { OrgMember } from '../../types';
import { normalizeImageUrl, readImageFile } from '../../utils/imageUtils';

export const AdminOrganizationView: React.FC = () => {
  const { orgMembers, updateOrgMember, addOrgMember, deleteOrgMember, reorderOrgMembers, isFirebaseConnected } = useLawApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Deletion Modal State
  const [memberToDelete, setMemberToDelete] = useState<OrgMember | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Form states
  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [roleTh, setRoleTh] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState<'executive' | 'corporate' | 'litigation' | 'labor' | 'advisory'>('executive');
  const [avatar, setAvatar] = useState('');
  const [degree, setDegree] = useState('');
  const [email, setEmail] = useState('');

  const departmentLabels: Record<string, string> = {
    executive: 'คณะผู้บริหารสูงสุด',
    corporate: 'กลุ่มงานที่ปรึกษากฎหมายธุรกิจ',
    litigation: 'กลุ่มงานดำเนินคดีและว่าความในศาล',
    labor: 'กลุ่มงานแรงงานและมรดก',
    advisory: 'กลุ่มงานนิติกรรมและข้อสัญญา'
  };

  const startEdit = (m: OrgMember) => {
    setEditingId(m.id);
    setIsAddingNew(false);
    setName(m.name);
    setNameEn(m.nameEn);
    setRoleTh(m.roleTh);
    setRole(m.role);
    setDepartment(m.department);
    setAvatar(m.avatar);
    setDegree(m.degree);
    setEmail(m.email || '');
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const startAdd = () => {
    setEditingId(null);
    setIsAddingNew(true);
    setName('');
    setNameEn('');
    setRoleTh('ทนายความประจำสำนัก');
    setRole('Associate Attorney');
    setDepartment('litigation');
    setAvatar('');
    setDegree('น.บ. เกียรตินิยม, เนติบัณฑิตไทย');
    setEmail('');
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (isAddingNew) {
      addOrgMember({
        name,
        nameEn,
        roleTh,
        role,
        department,
        departmentLabel: departmentLabels[department] || 'กลุ่มงานกฎหมาย',
        avatar: avatar || '',
        degree,
        email,
        isDisplayed: true,
        order: orgMembers.length + 1
      });
      showToast(`เพิ่มบุคลากร "${name}" เข้าสู่ผังองค์กรสำเร็จแล้ว`);
      setIsAddingNew(false);
    } else if (editingId) {
      updateOrgMember(editingId, {
        name,
        nameEn,
        roleTh,
        role,
        department,
        departmentLabel: departmentLabels[department] || 'กลุ่มงานกฎหมาย',
        avatar,
        degree,
        email
      });
      showToast(`อัปเดตข้อมูลของ "${name}" เรียบร้อยแล้ว`);
      setEditingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!memberToDelete) return;
    setIsDeleting(true);
    const targetName = memberToDelete.name;
    const targetId = memberToDelete.id;

    try {
      await deleteOrgMember(targetId);
      showToast(`ลบบุคลากร "${targetName}" ออกจากผังองค์กรเรียบร้อยแล้ว`);
    } catch (err) {
      console.error('[Admin] Delete org member error:', err);
      showToast(`เกิดข้อผิดพลาดในการลบ: ${String(err)}`);
    } finally {
      setIsDeleting(false);
      setMemberToDelete(null);
    }
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newMembers = [...orgMembers];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newMembers.length) return;

    const temp = newMembers[index];
    newMembers[index] = newMembers[targetIndex];
    newMembers[targetIndex] = temp;

    // update order numbers
    newMembers.forEach((m, idx) => {
      m.order = idx + 1;
    });

    reorderOrgMembers(newMembers);
    showToast('ปรับลำดับในผังองค์กรเรียบร้อย');
  };

  const filteredMembers = orgMembers.filter(m => {
    const matchSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.nameEn && m.nameEn.toLowerCase().includes(searchTerm.toLowerCase())) ||
      m.roleTh.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.degree && m.degree.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchDept = departmentFilter === 'all' || m.department === departmentFilter;
    return matchSearch && matchCatDept(m, departmentFilter);
  });

  function matchCatDept(m: OrgMember, filter: string) {
    if (filter === 'all') return true;
    return m.department === filter;
  }

  return (
    <div className="p-6 lg:p-10 space-y-6 bg-[#faf8f2] min-h-screen">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0b4f52] text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-[#b58428]/30 animate-fade-in">
          <span className="material-symbols-outlined text-[#efbf6a] text-[22px]">check_circle</span>
          <span className="text-xs font-hanken font-medium">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-white/70 hover:text-white">
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
              จัดการโครงสร้างองค์กร (Organization Directory)
            </h1>
            {isFirebaseConnected && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Cloud Sync
              </span>
            )}
          </div>
          <p className="font-hanken text-xs sm:text-sm text-[#717973] mt-1">
            เพิ่ม ลบ แก้ไข และจัดลำดับบุคลากร หุ้นส่วน และหัวหน้ากลุ่มงานกฎหมาย (มีผลต่อผังองค์กรทันที)
          </p>
        </div>

        <button
          onClick={startAdd}
          className="px-5 py-2.5 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">person_add</span>
          <span>เพิ่มบุคลากรใหม่</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#e7e4dc] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#717973] text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="ค้นหาชื่อ, ตำแหน่ง, คุณวุฒิ..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:border-[#0b4f52] focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-2.5 text-[#717973] hover:text-[#0b4f52]"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Department Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {[
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'executive', label: 'ผู้บริหาร' },
            { id: 'corporate', label: 'ธุรกิจ M&A' },
            { id: 'litigation', label: 'ดำเนินคดี' },
            { id: 'labor', label: 'แรงงาน/มรดก' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setDepartmentFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-hanken font-semibold transition-colors cursor-pointer ${
                departmentFilter === tab.id
                  ? 'bg-[#0b4f52] text-white shadow-xs'
                  : 'bg-[#faf8f2] text-[#556059] hover:bg-[#eae7df]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Edit / Add Modal Form */}
      {(isAddingNew || editingId) && (
        <div className="bg-white p-6 rounded-xl border-2 border-[#b58428] shadow-md space-y-4 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#b58428]">
                {isAddingNew ? 'person_add' : 'manage_accounts'}
              </span>
              <h3 className="font-syne text-base font-bold text-[#0b4f52]">
                {isAddingNew ? 'เพิ่มบุคลากรใหม่เข้าสู่ผังองค์กร' : 'แก้ไขข้อมูลบุคลากร'}
              </h3>
            </div>
            <button
              onClick={() => {
                setEditingId(null);
                setIsAddingNew(false);
              }}
              className="text-[#717973] hover:text-[#0b4f52] cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">ชื่อ-นามสกุล (ไทย) *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="เช่น ทนายสมเกียรติ มงคลชัย"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">ชื่อ-นามสกุล (อังกฤษ) *</label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={e => setNameEn(e.target.value)}
                  placeholder="เช่น Somkiat Mongkolchai"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">ตำแหน่งในองค์กร (ภาษาไทย)</label>
                <input
                  type="text"
                  value={roleTh}
                  onChange={e => setRoleTh(e.target.value)}
                  placeholder="เช่น ทนายความหุ้นส่วน / ที่ปรึกษากฎหมาย"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">ตำแหน่ง (ภาษาอังกฤษ)</label>
                <input
                  type="text"
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  placeholder="เช่น Partner / Senior Associate"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">กลุ่มงาน / สังกัด</label>
                <select
                  value={department}
                  onChange={e => setDepartment(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                >
                  <option value="executive">คณะผู้บริหารสูงสุด (Executive)</option>
                  <option value="corporate">ที่ปรึกษากฎหมายธุรกิจ (Corporate &amp; M&amp;A)</option>
                  <option value="litigation">ดำเนินคดีและศาล (Litigation)</option>
                  <option value="labor">แรงงานและมรดก (Labor &amp; Estate)</option>
                  <option value="advisory">นิติกรรมและสัญญา (Advisory)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">คุณวุฒิการศึกษา</label>
                <input
                  type="text"
                  value={degree}
                  onChange={e => setDegree(e.target.value)}
                  placeholder="น.บ. เกียรตินิยม, เนติบัณฑิตไทย"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">อีเมลทางการ</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@hongyoklaw.co.th"
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0b4f52] mb-1">ภาพถ่ายโปรไฟล์</label>
              <div className="flex gap-3 items-start">
                <div className="relative shrink-0">
                  {avatar ? (
                    <div className="relative group">
                      <img
                        src={avatar}
                        alt="Avatar preview"
                        referrerPolicy="no-referrer"
                        className="w-14 h-16 rounded-lg object-cover border border-[#d6dfd9] shadow-2xs"
                      />
                      <button
                        type="button"
                        onClick={() => setAvatar('')}
                        title="ลบรูปโปรไฟล์นี้ออก"
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center text-[10px] shadow cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className="w-14 h-16 rounded-lg bg-[#0b4f52]/10 border border-dashed border-[#d6dfd9] flex flex-col items-center justify-center text-[#717973] text-[10px]">
                      <span className="material-symbols-outlined text-[20px] text-[#0b4f52]">person</span>
                      <span>ไม่มีรูป</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={avatar}
                      onChange={e => {
                        const normalized = normalizeImageUrl(e.target.value);
                        setAvatar(normalized.url);
                      }}
                      placeholder="ระบุ URL รูปภาพ (รองรับ Google Drive, Dropbox) หรือเลือกไฟล์จากเครื่อง"
                      className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken font-mono"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-2.5 py-1 rounded border border-[#0b4f52]/30 bg-[#faf8f2] hover:bg-[#0b4f52]/5 text-[#0b4f52] text-[11px] font-hanken font-bold inline-flex items-center gap-1 transition-colors">
                      <span className="material-symbols-outlined text-[14px]">upload_file</span>
                      <span>เลือกไฟล์รูปจากเครื่อง</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const res = await readImageFile(file);
                            setAvatar(res.dataUrl);
                          } catch (err: any) {
                            alert(err.message || 'ไม่สามารถเปิดไฟล์รูปภาพได้');
                          }
                        }}
                      />
                    </label>
                    {avatar && (
                      <button
                        type="button"
                        onClick={() => setAvatar('')}
                        className="text-[11px] text-red-600 hover:underline flex items-center gap-1 cursor-pointer font-hanken"
                      >
                        <span className="material-symbols-outlined text-[14px]">delete</span>
                        ลบรูปภาพนี้ออก
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setIsAddingNew(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#0b4f52] text-white text-xs font-hanken font-bold shadow-xs hover:bg-[#083e40] cursor-pointer"
              >
                บันทึกข้อมูล
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Directory Grid */}
      {filteredMembers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e7e4dc] p-12 text-center">
          <span className="material-symbols-outlined text-4xl text-[#717973] mb-2">group_off</span>
          <h3 className="font-syne text-base font-bold text-[#0b4f52]">ไม่พบบุคลากรตามเงื่อนไข</h3>
          <p className="font-hanken text-xs text-[#717973] mt-1">ลองเปลี่ยนคำค้นหาหรือตัวกรองสายงาน</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member, idx) => (
            <div
              key={member.id}
              className="bg-white p-5 rounded-xl border border-[#e7e4dc] hover:border-[#0b4f52]/40 shadow-xs transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start gap-4">
                  {member.avatar ? (
                    <img
                      alt={member.name}
                      src={member.avatar}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 rounded-lg object-cover border border-[#e7e4dc] shrink-0 shadow-xs"
                    />
                  ) : (
                    <div className="w-16 h-20 rounded-lg bg-[#0b4f52]/10 border border-[#e7e4dc] flex items-center justify-center font-syne font-bold text-sm text-[#0b4f52] shrink-0">
                      {member.initials || member.name.slice(0, 2)}
                    </div>
                  )}
                  <div className="overflow-hidden flex-grow">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#b58428] uppercase tracking-wider block truncate">
                        {member.departmentLabel || member.department}
                      </span>
                      <span className="text-[10px] text-[#717973] font-mono">#{idx + 1}</span>
                    </div>
                    <h3 className="font-syne text-sm font-bold text-[#0b4f52] truncate mt-0.5">
                      {member.name}
                    </h3>
                    <p className="font-hanken text-[11px] text-[#717973] truncate">{member.nameEn}</p>
                    <p className="font-hanken text-xs text-[#1b1c19] font-semibold mt-1 truncate">
                      {member.roleTh}
                    </p>
                    <p className="font-hanken text-[11px] text-[#556059] mt-1 line-clamp-1">
                      {member.degree}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#f0eee8] flex items-center justify-between">
                <span className="text-[11px] font-hanken text-[#717973] truncate max-w-[140px]">
                  {member.email || 'hongyoklaw@gmail.com'}
                </span>
                <div className="flex items-center gap-1">
                  {/* Reorder Buttons */}
                  <button
                    onClick={() => handleMove(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1 rounded text-[#717973] hover:text-[#0b4f52] disabled:opacity-30 cursor-pointer"
                    title="เลื่อนขึ้น"
                  >
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                  </button>
                  <button
                    onClick={() => handleMove(idx, 'down')}
                    disabled={idx === filteredMembers.length - 1}
                    className="p-1 rounded text-[#717973] hover:text-[#0b4f52] disabled:opacity-30 cursor-pointer"
                    title="เลื่อนลง"
                  >
                    <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                  </button>
                  {/* Quick Remove Avatar Button if exists */}
                  {member.avatar && (
                    <button
                      onClick={() => {
                        updateOrgMember(member.id, { avatar: '' });
                        showToast(`นำรูปภาพของ "${member.name}" ออกเรียบร้อยแล้ว`);
                      }}
                      className="p-1.5 rounded text-amber-600 hover:text-amber-800 hover:bg-amber-50 cursor-pointer transition-colors"
                      title="นำรูปถ่ายออก (แสดงเป็นป้ายชื่อย่อแทน)"
                    >
                      <span className="material-symbols-outlined text-[18px]">no_photography</span>
                    </button>
                  )}
                  {/* Edit Button */}
                  <button
                    onClick={() => startEdit(member)}
                    className="p-1.5 rounded text-[#556059] hover:text-[#0b4f52] hover:bg-[#faf8f2] cursor-pointer"
                    title="แก้ไขข้อมูล"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                  {/* Delete Button (triggers In-App Modal) */}
                  <button
                    onClick={() => setMemberToDelete(member)}
                    className="p-1.5 rounded text-red-500 hover:text-red-700 hover:bg-red-50 cursor-pointer transition-colors"
                    title="ลบบุคลากรออกจากผังองค์กร"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= IN-APP CONFIRMATION MODAL FOR DELETION ================= */}
      {memberToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#e7e4dc] space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-red-600 text-[24px]">warning</span>
              </div>
              <div>
                <h3 className="font-syne text-lg font-bold text-[#0b4f52]">
                  ยืนยันการลบบุคลากร
                </h3>
                <p className="font-hanken text-xs text-[#717973]">
                  การดำเนินการนี้จะลบข้อมูลออกจากผังองค์กรและระบบฐานข้อมูล
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#faf8f2] border border-[#e7e4dc] flex items-center gap-3.5">
              {memberToDelete.avatar ? (
                <img
                  alt={memberToDelete.name}
                  src={memberToDelete.avatar}
                  className="w-12 h-14 rounded-lg object-cover border border-[#e7e4dc] shrink-0"
                />
              ) : (
                <div className="w-12 h-14 rounded-lg bg-[#0b4f52]/10 flex items-center justify-center font-bold text-[#0b4f52] shrink-0">
                  {memberToDelete.initials || 'HL'}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="font-syne text-sm font-bold text-[#0b4f52] truncate">
                  {memberToDelete.name}
                </p>
                <p className="font-hanken text-xs text-[#b58428] font-medium truncate">
                  {memberToDelete.roleTh}
                </p>
                <p className="font-hanken text-[11px] text-[#717973] truncate">
                  {memberToDelete.departmentLabel || memberToDelete.department}
                </p>
              </div>
            </div>

            <p className="text-xs font-hanken text-[#556059] leading-relaxed">
              คุณแน่ใจหรือไม่ว่าต้องการลบ <strong>"{memberToDelete.name}"</strong> ออกจากระบบผังองค์กรของ HONGYOK LAW?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setMemberToDelete(null)}
                className="px-4 py-2.5 rounded-lg border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] hover:bg-[#f5f3ec] transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-hanken font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>กำลังลบข้อมูล...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                    <span>ยืนยันการลบ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
