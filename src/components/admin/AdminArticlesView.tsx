import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { Article } from '../../types';

export const AdminArticlesView: React.FC = () => {
  const {
    articles,
    addArticle,
    deleteArticle,
    batchDeleteArticles,
    setEditingArticleId,
    setAdminTab,
    viewArticleDetail,
    isFirebaseConnected
  } = useLawApp();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ทั้งหมด');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Deletion Modal States
  const [articleToDelete, setArticleToDelete] = useState<{ id: string; title: string } | null>(null);
  const [isBatchDeleteModalOpen, setIsBatchDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Quick Add Article Modal State
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickCategory, setQuickCategory] = useState('กฎหมายธุรกิจและองค์กร');
  const [quickIsCustomCategory, setQuickIsCustomCategory] = useState(false);
  const [quickAuthor, setQuickAuthor] = useState('ผู้ดูแลระบบ (Admin)');
  const [quickAuthorRole, setQuickAuthorRole] = useState('ผู้ดูแลระบบ (Admin)');
  const [quickSummary, setQuickSummary] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [quickPublish, setQuickPublish] = useState(true);
  const [quickError, setQuickError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const filtered = articles.filter(art => {
    const matchSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.author.toLowerCase().includes(search.toLowerCase()) ||
      art.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'ทั้งหมด' || art.category === categoryFilter;
    const matchStatus =
      statusFilter === 'all' ||
      (statusFilter === 'published' && art.isPublished) ||
      (statusFilter === 'draft' && !art.isPublished);
    return matchSearch && matchCat && matchStatus;
  });

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filtered.length && filtered.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(a => a.id));
    }
  };

  const handleEdit = (id: string) => {
    setEditingArticleId(id);
    setAdminTab('editor');
  };

  // Confirm Single Delete
  const confirmDeleteSingle = async () => {
    if (!articleToDelete) return;
    setIsDeleting(true);
    try {
      await deleteArticle(articleToDelete.id);
      setSelectedIds(prev => prev.filter(id => id !== articleToDelete.id));
      showToast(`ลบบทความ "${articleToDelete.title}" ออกจากระบบและ Firebase เรียบร้อยแล้ว`);
      setArticleToDelete(null);
    } catch (err) {
      console.error('Delete error:', err);
      showToast('เกิดข้อผิดพลาดในการลบบทความ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsDeleting(false);
    }
  };

  // Confirm Batch Delete
  const confirmBatchDelete = async () => {
    if (selectedIds.length === 0) return;
    setIsDeleting(true);
    const count = selectedIds.length;
    try {
      await batchDeleteArticles(selectedIds);
      setSelectedIds([]);
      showToast(`ลบบทความที่เลือกทั้งหมด ${count} รายการออกจากระบบและ Firebase แล้ว`);
      setIsBatchDeleteModalOpen(false);
    } catch (err) {
      console.error('Batch delete error:', err);
      showToast('เกิดข้อผิดพลาดในการลบ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsDeleting(false);
    }
  };

  // Quick Add Article Submit
  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) {
      setQuickError('กรุณาระบุหัวข้อบทความ');
      return;
    }

    setIsSubmitting(true);
    setQuickError('');

    try {
      const newArt = addArticle({
        title: quickTitle.trim(),
        category: quickCategory,
        author: quickAuthor.trim() || 'ผู้ดูแลระบบ',
        authorRole: quickAuthorRole.trim() || 'ผู้ดูแลระบบ (Admin)',
        summary: quickSummary.trim() || quickTitle.trim(),
        content: quickContent.trim() || quickSummary.trim() || quickTitle.trim(),
        isPublished: quickPublish,
        status: quickPublish ? 'published' : 'draft',
        coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ'
      });

      // Reset form
      setQuickTitle('');
      setQuickSummary('');
      setQuickContent('');
      setQuickPublish(true);
      setIsQuickAddOpen(false);

      showToast(`เพิ่มบทความ "${newArt.title}" และซิงค์ขึ้น Firebase สำเร็จแล้ว!`);
    } catch (err) {
      console.error('Quick add error:', err);
      setQuickError('เกิดข้อผิดพลาดในการบันทึกบทความ');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 md:p-8 lg:p-10 space-y-6 bg-[#faf8f2] min-h-screen relative font-hanken">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#072417] text-white px-5 py-3.5 rounded-xl shadow-2xl border border-[#efbf6a]/40 flex items-center gap-3 animate-fade-in max-w-md">
          <span className="material-symbols-outlined text-[#efbf6a] text-xl shrink-0">check_circle</span>
          <span className="text-xs sm:text-sm font-medium leading-relaxed">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-white/60 hover:text-white ml-auto text-lg leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
              จัดการบทความ (Article Management)
            </h1>
            {isFirebaseConnected && (
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Firebase Live
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#717973] mt-1">
            เพิ่ม แก้ไข และลบบทความสาระความรู้ทางกฎหมาย ข้อมูลจะซิงค์กับฐานข้อมูล Firebase อัตโนมัติ
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          {/* Batch Delete Button (Visible when articles are selected) */}
          {selectedIds.length > 0 && (
            <button
              onClick={() => setIsBatchDeleteModalOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
              <span>ลบที่เลือก ({selectedIds.length})</span>
            </button>
          )}

          {/* Quick Add Article Modal Trigger */}
          <button
            onClick={() => {
              setQuickError('');
              setIsQuickAddOpen(true);
            }}
            className="px-4 py-2.5 rounded-lg bg-[#efbf6a] hover:bg-[#dfb15e] text-[#051f14] text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">bolt</span>
            <span>เพิ่มบทความด่วน</span>
          </button>

          {/* Full Editor Article Button */}
          <button
            onClick={() => {
              setEditingArticleId(null);
              setAdminTab('editor');
            }}
            className="px-4 py-2.5 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">add_circle</span>
            <span>เขียนบทความใหม่ (เต็มรูปแบบ)</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e7e4dc] shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Status Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              statusFilter === 'all'
                ? 'bg-[#0b4f52] text-white'
                : 'bg-[#faf8f2] text-[#556059] hover:bg-[#f0eee8]'
            }`}
          >
            ทั้งหมด ({articles.length})
          </button>
          <button
            onClick={() => setStatusFilter('published')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              statusFilter === 'published'
                ? 'bg-[#0b4f52] text-white'
                : 'bg-[#faf8f2] text-[#556059] hover:bg-[#f0eee8]'
            }`}
          >
            เผยแพร่แล้ว ({articles.filter(a => a.isPublished).length})
          </button>
          <button
            onClick={() => setStatusFilter('draft')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              statusFilter === 'draft'
                ? 'bg-[#0b4f52] text-white'
                : 'bg-[#faf8f2] text-[#556059] hover:bg-[#f0eee8]'
            }`}
          >
            ฉบับร่าง ({articles.filter(a => !a.isPublished).length})
          </button>
        </div>

        {/* Search & Category */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#717973] text-[18px]">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="ค้นหาชื่อบทความ, ผู้เขียน..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#faf8f2] text-xs border border-[#d6dfd9] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto py-2 px-3 rounded-lg bg-[#faf8f2] text-xs border border-[#d6dfd9] text-[#556059] focus:outline-none cursor-pointer"
          >
            <option value="ทั้งหมด">ทุกหมวดหมู่</option>
            {Array.from(new Set([
              'กฎหมายธุรกิจและองค์กร',
              'กฎหมายแรงงานและการจ้างงาน',
              'คดีแพ่งและพาณิชย์',
              'กฎหมายครอบครัวและมรดก',
              ...articles.map(a => a.category).filter(Boolean)
            ])).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-xl border border-[#e7e4dc] shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0b4f52]/5 text-[#0b4f52] flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">menu_book</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0b4f52]">ไม่พบบทความตามเงื่อนไข</h3>
              <p className="text-xs text-[#717973] mt-1 max-w-sm mx-auto">
                {search || categoryFilter !== 'ทั้งหมด' || statusFilter !== 'all'
                  ? 'ลองเปลี่ยนคำค้นหา หรือล้างตัวกรองเพื่อดูบทความทั้งหมด'
                  : 'ยังไม่มีบทความในระบบ เริ่มต้นสร้างบทความแรกเพื่อให้ผู้ใช้เข้าชมได้เลย'}
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              {(search || categoryFilter !== 'ทั้งหมด' || statusFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearch('');
                    setCategoryFilter('ทั้งหมด');
                    setStatusFilter('all');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] text-xs font-semibold text-[#556059] hover:bg-[#f0eee8] cursor-pointer"
                >
                  ล้างตัวกรอง
                </button>
              )}
              <button
                onClick={() => {
                  setQuickError('');
                  setIsQuickAddOpen(true);
                }}
                className="px-4 py-2 rounded-lg bg-[#efbf6a] text-[#051f14] text-xs font-bold hover:bg-[#dfb15e] cursor-pointer flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">add</span>
                <span>เพิ่มบทความทันที</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#faf8f2] text-[#717973] border-b border-[#e7e4dc] font-bold">
                  <th className="py-3.5 px-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={selectedIds.length > 0 && selectedIds.length === filtered.length}
                      onChange={handleSelectAll}
                      className="rounded text-[#0b4f52] focus:ring-[#0b4f52] cursor-pointer"
                    />
                  </th>
                  <th className="py-3.5 px-4 min-w-[260px]">ชื่อบทความและภาพหน้าปก</th>
                  <th className="py-3.5 px-4">หมวดหมู่</th>
                  <th className="py-3.5 px-4">ผู้เขียน</th>
                  <th className="py-3.5 px-4">วันที่เผยแพร่</th>
                  <th className="py-3.5 px-4 text-center">ยอดเข้าชม</th>
                  <th className="py-3.5 px-4 text-center">สถานะ</th>
                  <th className="py-3.5 px-6 text-right">การจัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {filtered.map(art => (
                  <tr key={art.id} className="hover:bg-[#fcfaf5] transition-colors">
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(art.id)}
                        onChange={() => handleToggleSelect(art.id)}
                        className="rounded text-[#0b4f52] focus:ring-[#0b4f52] cursor-pointer"
                      />
                    </td>
                    <td className="py-4 px-4 max-w-md">
                      <div className="flex items-center gap-3">
                        {art.coverImage ? (
                          <img
                            alt={art.title}
                            src={art.coverImage}
                            className="w-14 h-11 rounded object-cover shrink-0 border border-[#e7e4dc]"
                          />
                        ) : (
                          <div className="w-14 h-11 rounded bg-[#0b4f52]/10 border border-[#e7e4dc] shrink-0 flex items-center justify-center text-[10px] text-[#0b4f52] font-bold">
                            HL
                          </div>
                        )}
                        <div className="overflow-hidden">
                          <p
                            onClick={() => handleEdit(art.id)}
                            className="font-bold text-[#0b4f52] hover:text-[#b58428] truncate cursor-pointer transition-colors"
                            title={art.title}
                          >
                            {art.title}
                          </p>
                          <span className="text-[11px] text-[#717973] block truncate">
                            {art.slug || art.id}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded bg-[#faf8f2] text-[#556059] border border-[#e7e4dc] font-medium">
                        {art.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-[#556059] whitespace-nowrap">{art.author}</td>
                    <td className="py-4 px-4 text-[#717973] whitespace-nowrap">{art.date}</td>
                    <td className="py-4 px-4 text-center font-semibold text-[#0b4f52]">
                      {art.views?.toLocaleString() || 0}
                    </td>
                    <td className="py-4 px-4 text-center whitespace-nowrap">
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
                      <div className="flex items-center justify-end gap-1">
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
                        <button
                          onClick={() => setArticleToDelete({ id: art.id, title: art.title })}
                          title="ลบบทความ"
                          className="p-1.5 rounded text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Bar */}
        <div className="p-4 border-t border-[#f0eee8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#717973]">
          <span>
            แสดง {filtered.length} รายการ จากทั้งหมด {articles.length} รายการ
            {selectedIds.length > 0 && ` (เลือกอยู่ ${selectedIds.length} รายการ)`}
          </span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded bg-[#faf8f2] border border-[#e7e4dc] text-[#556059] cursor-default">
              หน้า 1 จาก 1
            </button>
          </div>
        </div>
      </div>

      {/* ================= MODAL: Single Article Delete Confirmation ================= */}
      {articleToDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#e7e4dc] space-y-4 animate-scale-up">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">delete_forever</span>
              </div>
              <div className="flex-1">
                <h3 className="font-syne text-lg font-bold text-gray-900">
                  ยืนยันการลบบทความ?
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  การกระทำนี้จะลบบทความออกจากระบบและฐานข้อมูล Firebase อย่างถาวร และไม่สามารถกู้คืนได้
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-red-50/70 rounded-xl border border-red-100 text-xs text-gray-800">
              <span className="text-gray-500 block mb-0.5">บทความที่ต้องการลบ:</span>
              <span className="font-bold text-red-950 block">{articleToDelete.title}</span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setArticleToDelete(null)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={confirmDeleteSingle}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>กำลังลบ...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">delete</span>
                    <span>ยืนยันการลบถาวร</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: Batch Delete Confirmation ================= */}
      {isBatchDeleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#e7e4dc] space-y-4 animate-scale-up">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">delete_sweep</span>
              </div>
              <div className="flex-1">
                <h3 className="font-syne text-lg font-bold text-gray-900">
                  ยืนยันลบบทความที่เลือก {selectedIds.length} รายการ?
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  บทความทั้ง {selectedIds.length} รายการจะถูกลบออกจากเว็บไซต์และฐานข้อมูล Firebase อย่างถาวร
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsBatchDeleteModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={confirmBatchDelete}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>กำลังลบ {selectedIds.length} รายการ...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">delete</span>
                    <span>ยืนยันลบทั้งหมด {selectedIds.length} รายการ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: Quick Add Article ================= */}
      {isQuickAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-[#e7e4dc] my-8 animate-scale-up">
            <div className="flex items-center justify-between pb-4 border-b border-[#e7e4dc]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#efbf6a]/20 text-[#0b4f52] flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">bolt</span>
                </div>
                <div>
                  <h3 className="font-syne text-lg font-bold text-[#0b4f52]">เพิ่มบทความด่วน (Quick Add)</h3>
                  <p className="text-[11px] text-[#717973]">กรอกข้อมูลสำคัญและเผยแพร่ไปยัง Firebase ได้ทันที</p>
                </div>
              </div>
              <button
                onClick={() => setIsQuickAddOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1 text-xl leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleQuickAddSubmit} className="space-y-4 pt-4">
              {quickError && (
                <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">error</span>
                  <span>{quickError}</span>
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  หัวข้อบทความ (Title) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={quickTitle}
                  onChange={e => setQuickTitle(e.target.value)}
                  placeholder="เช่น มาตรการทางกฎหมายในการปกป้องสิทธิ์องค์กร..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none"
                />
              </div>

              {/* Category & Author */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-gray-700">หมวดหมู่ (Category)</label>
                    {!quickIsCustomCategory ? (
                      <button
                        type="button"
                        onClick={() => setQuickIsCustomCategory(true)}
                        className="text-[11px] text-[#b58428] font-bold hover:underline cursor-pointer"
                      >
                        + พิมพ์หมวดหมู่อื่นๆ
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setQuickIsCustomCategory(false);
                          if (!quickCategory) setQuickCategory('กฎหมายธุรกิจและองค์กร');
                        }}
                        className="text-[11px] text-[#0b4f52] font-bold hover:underline cursor-pointer"
                      >
                        เลือกจากรายการ
                      </button>
                    )}
                  </div>
                  {!quickIsCustomCategory ? (
                    <select
                      value={quickCategory}
                      onChange={e => {
                        if (e.target.value === '__custom__') {
                          setQuickIsCustomCategory(true);
                        } else {
                          setQuickCategory(e.target.value);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none bg-white cursor-pointer"
                    >
                      <option value="กฎหมายธุรกิจและองค์กร">กฎหมายธุรกิจและองค์กร</option>
                      <option value="กฎหมายแรงงานและการจ้างงาน">กฎหมายแรงงานและการจ้างงาน</option>
                      <option value="คดีแพ่งและพาณิชย์">คดีแพ่งและพาณิชย์</option>
                      <option value="กฎหมายครอบครัวและมรดก">กฎหมายครอบครัวและมรดก</option>
                      <option value="กฎหมายอาญา">กฎหมายอาญา</option>
                      <option value="กฎหมายที่ดินและอสังหาริมทรัพย์">กฎหมายที่ดินและอสังหาริมทรัพย์</option>
                      <option value="คำพิพากษาศาลฎีกาและแนววิเคราะห์">คำพิพากษาศาลฎีกาและแนววิเคราะห์</option>
                      <option value="__custom__">✍️ อื่นๆ (เลือกเพื่อพิมพ์ระบุเอง...)</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={quickCategory}
                      onChange={e => setQuickCategory(e.target.value)}
                      placeholder="พิมพ์ชื่อหมวดหมู่ เช่น กฎหมายอาญา..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#0b4f52] text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none"
                      autoFocus
                    />
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-gray-700">ผู้เขียน (Author)</label>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickAuthor('ผู้ดูแลระบบ (Admin)');
                        setQuickAuthorRole('ผู้ดูแลระบบ (Admin)');
                      }}
                      className="text-[10px] text-[#0b4f52] font-semibold hover:underline cursor-pointer"
                    >
                      + เลือกแอดมิน
                    </button>
                  </div>
                  <input
                    type="text"
                    value={quickAuthor}
                    onChange={e => setQuickAuthor(e.target.value)}
                    placeholder="เช่น ผู้ดูแลระบบ, ทนายหงษ์หยก ธนสิทธิ์"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none"
                  />
                </div>
              </div>

              {/* Author Role Field */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-gray-700">
                    ตำแหน่ง / บทบาทของผู้เขียน (Role / Position)
                  </label>
                </div>
                <input
                  type="text"
                  value={quickAuthorRole}
                  onChange={e => setQuickAuthorRole(e.target.value)}
                  placeholder="เช่น ผู้ดูแลระบบ (Admin), แอดมินเว็บไซต์, ทีมสื่อสารองค์กร"
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none"
                />
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                  <span className="text-[10px] text-gray-500 font-medium">ตำแหน่งด่วน:</span>
                  {[
                    'ผู้ดูแลระบบ (Admin)',
                    'แอดมินเพจและเว็บไซต์',
                    'กองบรรณาธิการข่าวสาร',
                    'ทนายความประจำสำนัก'
                  ].map(roleItem => (
                    <button
                      key={roleItem}
                      type="button"
                      onClick={() => setQuickAuthorRole(roleItem)}
                      className={`text-[10px] px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                        quickAuthorRole === roleItem
                          ? 'bg-[#0b4f52] text-white border-[#0b4f52]'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-[#0b4f52]'
                      }`}
                    >
                      {roleItem}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  สรุปย่อบทความ (Summary / Abstract)
                </label>
                <textarea
                  rows={2}
                  value={quickSummary}
                  onChange={e => setQuickSummary(e.target.value)}
                  placeholder="บทสรุปย่อ 1-2 ประโยคสำหรับแสดงบนการ์ดและหน้าแรก..."
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none resize-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  เนื้อหาบทความ (Content)
                </label>
                <textarea
                  rows={4}
                  value={quickContent}
                  onChange={e => setQuickContent(e.target.value)}
                  placeholder="พิมพ์เนื้อหาบทความ ข้อกฎหมาย คำพิพากษา หรือข้อแนะนำ..."
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#0b4f52]/30 focus:border-[#0b4f52] outline-none"
                />
              </div>

              {/* Publish Toggle */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <span className="text-xs font-bold text-gray-800 block">เผยแพร่ทันที (Publish Immediately)</span>
                  <span className="text-[11px] text-gray-500">
                    {quickPublish ? 'บทความจะแสดงบนเว็บไซต์สาธารณะทันที' : 'บันทึกเป็นฉบับร่าง ยังไม่แสดงบนหน้าเว็บ'}
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={quickPublish}
                    onChange={e => setQuickPublish(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0b4f52]"></div>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setIsQuickAddOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>กำลังบันทึก...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-base text-[#efbf6a]">save</span>
                      <span>บันทึกบทความ</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
