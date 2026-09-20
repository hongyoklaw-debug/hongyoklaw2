import React, { useState, useEffect } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { Article } from '../../types';
import { normalizeImageUrl, readImageFile } from '../../utils/imageUtils';

export const AdminArticleEditorView: React.FC = () => {
  const {
    editingArticleId,
    setEditingArticleId,
    articles,
    addArticle,
    updateArticle,
    setAdminTab,
    viewArticleDetail,
    mediaAssets
  } = useLawApp();

  const existing = articles.find(a => a.id === editingArticleId);

  const [title, setTitle] = useState(existing?.title || '');
  const [slug, setSlug] = useState(existing?.slug || '');
  const [summary, setSummary] = useState(existing?.summary || '');
  const [content, setContent] = useState(existing?.content || '');
  const [category, setCategory] = useState(existing?.category || 'กฎหมายธุรกิจและองค์กร');
  const [author, setAuthor] = useState(existing?.author || 'ดร. กรกนก รัตนสุวรรณ');
  const [coverImage, setCoverImage] = useState(
    existing?.coverImage ||
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ'
  );
  const [isPublished, setIsPublished] = useState(existing ? existing.isPublished : true);
  const [isFeatured, setIsFeatured] = useState(existing?.isFeatured || false);
  const [tags, setTags] = useState<string[]>(
    existing?.tags || ['LegalDueDiligence', 'ควบรวมกิจการ', 'สัญญาธุรกิจ', 'ที่ปรึกษากฎหมาย']
  );
  const [newTagInput, setNewTagInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [titleError, setTitleError] = useState('');
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [savedArticleData, setSavedArticleData] = useState<Article | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [coverWarning, setCoverWarning] = useState<string | null>(null);
  const [coverError, setCoverError] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  useEffect(() => {
    if (existing) {
      setTitle(existing.title);
      setSlug(existing.slug);
      setSummary(existing.summary);
      setContent(existing.content);
      setCategory(existing.category);
      setAuthor(existing.author);
      setCoverImage(existing.coverImage);
      setIsPublished(existing.isPublished);
      setIsFeatured(existing.isFeatured || false);
      setTags(existing.tags || []);
    } else {
      setTitle('');
      setSlug('');
      setSummary('');
      setContent('');
      setCategory('กฎหมายธุรกิจและองค์กร');
      setAuthor('นายหงษ์หยก ธนสิทธิ์');
      setIsPublished(true);
      setIsFeatured(false);
      setTags(['กฎหมาย']);
    }
  }, [editingArticleId]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (titleError) setTitleError('');
    if (!existing) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-zA-Z0-9\u0E00-\u0E7F]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generatedSlug || `article-${Date.now()}`);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(newTagInput.trim())) {
        setTags([...tags, newTagInput.trim()]);
      }
      setNewTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSave = (publishState: boolean) => {
    if (!title.trim()) {
      setTitleError('กรุณากรอกหัวข้อบทความก่อนบันทึก');
      return;
    }
    setTitleError('');
    setIsSaving(true);

    const payload: Partial<Article> = {
      title: title.trim(),
      slug: slug || `article-${Date.now()}`,
      summary: summary.trim() || title.trim(),
      content: content.trim() || summary.trim() || title.trim(),
      category,
      author: author.trim() || 'ทนายหงษ์หยก ธนสิทธิ์',
      coverImage,
      tags,
      isPublished: publishState,
      isFeatured,
      readTimeMinutes: Math.max(3, Math.ceil((content.length || 500) / 500)),
      status: publishState ? 'published' : 'draft'
    };

    let resultArticle: Article;
    if (editingArticleId && existing) {
      updateArticle(editingArticleId, payload);
      resultArticle = { ...existing, ...payload } as Article;
    } else {
      resultArticle = addArticle(payload);
      setEditingArticleId(resultArticle.id);
    }

    setSavedArticleData(resultArticle);
    setSavedSuccess(true);
    setIsSaving(false);
    setSaveModalOpen(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="p-8 lg:p-10 space-y-6 bg-[#faf8f2] min-h-screen">
      {/* Top Header with Save Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <div className="flex items-center gap-2 text-xs font-hanken text-[#717973] mb-1">
            <button onClick={() => setAdminTab('articles')} className="hover:text-[#0b4f52]">
              จัดการบทความ
            </button>
            <span>/</span>
            <span className="text-[#0b4f52] font-semibold">
              {editingArticleId ? 'แก้ไขบทความ' : 'เขียนบทความใหม่'}
            </span>
          </div>
          <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
            {editingArticleId ? 'แก้ไขบทความ (Article Editor)' : 'เขียนบทความใหม่ (New Article)'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-hanken text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1 font-semibold animate-fade-in">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              บันทึกเรียบร้อยแล้ว
            </span>
          )}

          <button
            type="button"
            onClick={() => handleSave(false)}
            className="px-4 py-2 rounded-lg bg-white border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] hover:text-[#0b4f52] hover:border-[#0b4f52] transition-colors cursor-pointer shadow-2xs"
          >
            บันทึกฉบับร่าง
          </button>

          {existing && (
            <button
              type="button"
              onClick={() => viewArticleDetail(existing)}
              className="px-4 py-2 rounded-lg bg-white border border-[#d6dfd9] text-xs font-hanken font-bold text-[#b58428] hover:border-[#b58428] transition-colors cursor-pointer shadow-2xs"
            >
              ดูตัวอย่างหน้าเว็บ
            </button>
          )}

          <button
            type="button"
            onClick={() => handleSave(true)}
            className="px-5 py-2.5 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">publish</span>
            <span>บันทึกและเผยแพร่</span>
          </button>
        </div>
      </div>

      {/* Editor Main Canvas & Right Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: ARTICLE CONTENT CANVAS (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Title & Slug Box */}
          <div className="bg-white p-6 rounded-xl border border-[#e7e4dc] shadow-xs space-y-4">
            <div>
              <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                หัวข้อบทความ (Article Title) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={e => handleTitleChange(e.target.value)}
                placeholder="ระบุชื่อบทความทางกฎหมาย..."
                className={`w-full px-4 py-3 rounded-lg bg-[#faf8f2] border ${
                  titleError ? 'border-red-500 ring-2 ring-red-200' : 'border-[#d6dfd9]'
                } text-sm sm:text-base font-syne font-bold text-[#0b4f52] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40`}
              />
              {titleError && (
                <p className="text-xs text-red-600 font-semibold mt-1.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">error</span>
                  {titleError}
                </p>
              )}
            </div>

            <div>
              <label className="block font-hanken text-xs font-bold text-[#717973] mb-1">
                URL Slug / ลิงก์บทความ
              </label>
              <div className="flex items-center gap-2 bg-[#faf8f2] px-3 py-2 rounded-lg border border-[#e7e4dc] text-xs font-mono text-[#556059]">
                <span>https://hongyoklaw.co.th/insights/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                  className="bg-transparent focus:outline-none flex-grow font-mono text-[#0b4f52] font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block font-hanken text-xs font-bold text-[#0b4f52] mb-1.5">
                คำโปรยสรุปบทความ (Excerpt / Lead Summary)
              </label>
              <textarea
                rows={3}
                value={summary}
                onChange={e => setSummary(e.target.value)}
                placeholder="บทคัดย่อหรือสรุปประเด็นสำคัญสำหรับแสดงในการ์ดตัวอย่างและ Social Share..."
                className="w-full px-4 py-2.5 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#0b4f52]/40"
              ></textarea>
            </div>
          </div>

          {/* Sticky Formatting Toolbar & Rich Editor Canvas */}
          <div className="bg-white rounded-xl border border-[#e7e4dc] shadow-xs overflow-hidden">
            {/* Toolbar */}
            <div className="bg-[#faf8f2] p-2.5 border-b border-[#e7e4dc] flex flex-wrap items-center gap-1 text-[#556059]">
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs"
              >
                <b>B</b>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] italic text-xs font-serif"
              >
                <i>I</i>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] underline text-xs"
              >
                <u>U</u>
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs"
              >
                H1
              </button>
              <button
                type="button"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs"
              >
                H2
              </button>
              <button
                type="button"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs"
              >
                H3
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">format_quote</span>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">format_list_bulleted</span>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">format_list_numbered</span>
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">link</span>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">image</span>
              </button>
              <button
                type="button"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52]"
              >
                <span className="material-symbols-outlined text-[16px]">table_chart</span>
              </button>
            </div>

            {/* Content Textarea */}
            <div className="p-6">
              <textarea
                rows={16}
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="เขียนเนื้อหาบทวิเคราะห์ทางกฎหมาย โดยสามารถใส่หัวข้อข้อกฎหมาย ย่อหน้า และอ้างอิงคำพิพากษาศาลฎีกาได้ที่นี่..."
                className="w-full text-sm font-hanken text-[#1b1c19] leading-relaxed focus:outline-none resize-y"
              ></textarea>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INSPECTOR & METADATA (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Publication Settings */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-4">
            <h3 className="font-syne text-sm font-bold text-[#0b4f52] pb-2 border-b border-[#f0eee8]">
              การเผยแพร่และสถานะ (Publish Status)
            </h3>

            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="pubStatus"
                  checked={isPublished}
                  onChange={() => setIsPublished(true)}
                  className="text-[#0b4f52] focus:ring-[#0b4f52]"
                />
                <span className="text-xs font-hanken font-semibold text-[#1b1c19]">
                  เผยแพร่สู่สาธารณะทันที (Published)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="pubStatus"
                  checked={!isPublished}
                  onChange={() => setIsPublished(false)}
                  className="text-[#0b4f52] focus:ring-[#0b4f52]"
                />
                <span className="text-xs font-hanken font-semibold text-[#1b1c19]">
                  บันทึกเป็นฉบับร่างภายใน (Draft Only)
                </span>
              </label>
            </div>

            <div className="pt-2 border-t border-[#f0eee8]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={e => setIsFeatured(e.target.checked)}
                  className="rounded text-[#b58428] focus:ring-[#b58428]"
                />
                <span className="text-xs font-hanken font-semibold text-[#b58428]">
                  ปักหมุดเป็นบทความเด่นประจำสัปดาห์ (Featured)
                </span>
              </label>
            </div>
          </div>

          {/* Card 2: Author Selection */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-3">
            <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
              ผู้เขียนบทความ (Author Attribution)
            </h3>
            <select
              value={author}
              onChange={e => setAuthor(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none cursor-pointer"
            >
              <option value="ดร. กรกนก รัตนสุวรรณ">ดร. กรกนก รัตนสุวรรณ (Partner M&amp;A)</option>
              <option value="นายหงษ์หยก ธนสิทธิ์">นายหงษ์หยก ธนสิทธิ์ (Senior Partner)</option>
              <option value="ทนายเกียรติศักดิ์ วงศ์พิสิฐ">ทนายเกียรติศักดิ์ วงศ์พิสิฐ (Head of Litigation)</option>
              <option value="ทนายวรภัทร ชลธิชา">ทนายวรภัทร ชลธิชา (Head of Labor &amp; Estate)</option>
              <option value="นิติกรพิมลพร สิทธิเวช">นิติกรพิมลพร สิทธิเวช (Contract Specialist)</option>
            </select>
          </div>

          {/* Card 3: Featured Cover Image */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
                ภาพหน้าปกบทความ (Cover Image)
              </h3>
              <button
                type="button"
                onClick={() => setShowMediaPicker(true)}
                className="text-[11px] font-hanken font-bold text-[#0b4f52] hover:text-[#b58428] flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">photo_library</span>
                <span>เลือกจากคลัง</span>
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-[#e7e4dc] h-36 bg-[#faf8f2] relative flex items-center justify-center">
              {coverImage ? (
                <>
                  <img
                    alt="Cover preview"
                    src={coverImage}
                    referrerPolicy="no-referrer"
                    onError={() => setCoverError(true)}
                    onLoad={() => {
                      setCoverError(false);
                      setCoverWarning(null);
                    }}
                    className="w-full h-full object-cover"
                  />
                  {coverError && (
                    <div className="absolute inset-0 bg-amber-50/90 p-3 flex flex-col items-center justify-center text-center">
                      <span className="material-symbols-outlined text-amber-600 text-[22px]">broken_image</span>
                      <p className="text-[11px] font-bold text-amber-900 mt-1">รูปภาพโหลดไม่ขึ้น</p>
                      <p className="text-[10px] text-amber-700">ลิงก์อาจถูกตั้งค่าเป็นส่วนตัว หรือไม่ใช่ไฟล์ภาพโดยตรง</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#717973] font-hanken">
                  ยังไม่ได้ระบุรูปภาพหน้าปก
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={coverImage}
                  onChange={e => {
                    const normalized = normalizeImageUrl(e.target.value);
                    setCoverImage(normalized.url);
                    setCoverWarning(normalized.warning || null);
                  }}
                  placeholder="วาง URL รูปภาพ (รองรับ Google Drive, Dropbox)..."
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-[11px] font-mono text-[#556059] focus:outline-none"
                />
              </div>

              {/* Upload file directly button */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <label className="cursor-pointer px-3 py-1.5 rounded-lg border border-[#0b4f52]/30 bg-[#faf8f2] hover:bg-[#0b4f52]/5 text-[#0b4f52] text-[11px] font-hanken font-bold flex items-center gap-1.5 transition-colors">
                  <span className="material-symbols-outlined text-[14px]">upload_file</span>
                  <span>เลือกรูปจากเครื่อง</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const res = await readImageFile(file);
                        setCoverImage(res.dataUrl);
                        setCoverError(false);
                        setCoverWarning(null);
                      } catch (err: any) {
                        alert(err.message || 'ไม่สามารถเปิดไฟล์รูปภาพได้');
                      }
                    }}
                  />
                </label>
                {coverImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setCoverImage('');
                      setCoverError(false);
                      setCoverWarning(null);
                    }}
                    className="text-[11px] font-hanken text-red-500 hover:underline cursor-pointer"
                  >
                    ลบภาพออก
                  </button>
                )}
              </div>

              {coverWarning && (
                <p className="text-[10px] font-hanken text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                  {coverWarning}
                </p>
              )}
            </div>
          </div>

          {/* Media Picker Modal */}
          {showMediaPicker && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl border border-[#e7e4dc] space-y-4 max-h-[85vh] flex flex-col">
                <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
                  <h3 className="font-syne text-base font-bold text-[#0b4f52]">
                    เลือกรูปภาพจากคลังสื่อ (Media Library)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowMediaPicker(false)}
                    className="text-[#717973] hover:text-[#0b4f52] p-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <div className="overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-3 p-1 flex-1">
                  {mediaAssets.map(asset => (
                    <div
                      key={asset.id}
                      onClick={() => {
                        setCoverImage(asset.url);
                        setCoverError(false);
                        setCoverWarning(null);
                        setShowMediaPicker(false);
                      }}
                      className="group cursor-pointer rounded-lg border border-[#e7e4dc] overflow-hidden hover:border-[#0b4f52] hover:shadow-md transition-all relative"
                    >
                      <div className="h-28 bg-[#faf8f2]">
                        <img
                          src={asset.url}
                          alt={asset.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-2 bg-white text-[11px] font-hanken text-[#0b4f52] font-semibold truncate">
                        {asset.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Card 4: Category & Tags */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-3">
            <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
              หมวดหมู่และแท็ก (Taxonomy)
            </h3>
            <div>
              <label className="block text-[11px] font-hanken font-bold text-[#717973] mb-1">หมวดหมู่หลัก</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none cursor-pointer"
              >
                <option value="กฎหมายธุรกิจและองค์กร">กฎหมายธุรกิจและองค์กร</option>
                <option value="กฎหมายแรงงานและการจ้างงาน">กฎหมายแรงงานและการจ้างงาน</option>
                <option value="คดีแพ่งและพาณิชย์">คดีแพ่งและพาณิชย์</option>
                <option value="กฎหมายครอบครัวและมรดก">กฎหมายครอบครัวและมรดก</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-hanken font-bold text-[#717973] mb-1">
                แท็กบทความ (กด Enter เพื่อเพิ่ม)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map(t => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#faf8f2] border border-[#e7e4dc] text-[11px] font-hanken text-[#556059]"
                  >
                    #{t}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(t)}
                      className="hover:text-red-500 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={newTagInput}
                onChange={e => setNewTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="พิมพ์แท็กแล้วกด Enter..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:outline-none"
              />
            </div>
          </div>

          {/* Card 5: SEO Preview */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
                Google Search Preview
              </h3>
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
                SEO 92/100
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] text-left">
              <p className="text-[11px] text-[#202124] font-mono truncate">
                https://hongyoklaw.co.th &gt; insights &gt; {slug || 'article'}
              </p>
              <p className="text-xs font-bold text-[#1a0dab] line-clamp-1 mt-0.5">
                {title || 'หัวข้อบทความทางกฎหมาย | HONGYOK LAW'}
              </p>
              <p className="text-[11px] text-[#4d5156] line-clamp-2 mt-1">
                {summary || 'คำอธิบายบทความกฎหมายสำหรับผลการค้นหาบน Search Engine...'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Save Success Modal */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#e7e4dc] space-y-4 animate-scale-up font-hanken">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
              </div>
              <div>
                <h3 className="font-syne text-lg font-bold text-[#0b4f52]">
                  บันทึกบทความสำเร็จแล้ว!
                </h3>
                <p className="text-xs text-[#717973] mt-0.5">
                  ข้อมูลบทความได้รับการซิงค์ไปยัง Firebase เรียบร้อยแล้ว
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-[#faf8f2] rounded-xl border border-[#e7e4dc] space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#717973]">สถานะ:</span>
                <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                  savedArticleData?.isPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {savedArticleData?.isPublished ? 'เผยแพร่แล้ว (Public)' : 'ฉบับร่าง (Draft)'}
                </span>
              </div>
              <p className="font-bold text-[#0b4f52] truncate pt-1">
                {savedArticleData?.title}
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSaveModalOpen(false);
                  setAdminTab('articles');
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base text-[#efbf6a]">list_alt</span>
                <span>ดูรายการบทความทั้งหมด</span>
              </button>

              {savedArticleData && (
                <button
                  type="button"
                  onClick={() => {
                    setSaveModalOpen(false);
                    viewArticleDetail(savedArticleData);
                  }}
                  className="w-full py-2 px-4 rounded-xl bg-white border border-[#d6dfd9] hover:border-[#b58428] text-[#b58428] hover:text-[#966b1e] text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">visibility</span>
                  <span>ดูตัวอย่างบทความบนหน้าเว็บ</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSaveModalOpen(false)}
                className="w-full py-2 px-4 rounded-xl text-xs text-[#717973] hover:text-[#0b4f52] font-semibold transition-colors cursor-pointer"
              >
                แก้ไขบทความนี้ต่อ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
