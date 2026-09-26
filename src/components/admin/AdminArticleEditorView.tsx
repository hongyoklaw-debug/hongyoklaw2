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
    mediaAssets,
    orgMembers
  } = useLawApp();

  const PRESET_AUTHORS = [
    'ดร. กรกนก รัตนสุวรรณ',
    'นายหงษ์หยก ธนสิทธิ์',
    'ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    'ทนายวรภัทร ชลธิชา',
    'นิติกรพิมลพร สิทธิเวช'
  ];

  const PRESET_AUTHOR_ROLES: Record<string, string> = {
    'ดร. กรกนก รัตนสุวรรณ': 'Partner M&A และกฎหมายธุรกิจ',
    'นายหงษ์หยก ธนสิทธิ์': 'Senior Partner และผู้บริหารสำนักกฎหมาย',
    'ทนายเกียรติศักดิ์ วงศ์พิสิฐ': 'Head of Litigation (ฝ่ายคดีและการระงับข้อพิพาท)',
    'ทนายวรภัทร ชลธิชา': 'Head of Labor & Estate (ฝ่ายแรงงานและมรดก)',
    'นิติกรพิมลพร สิทธิเวช': 'Contract Specialist (ผู้เชี่ยวชาญการตรวจร่างสัญญา)'
  };

  const PRESET_CATEGORIES = [
    'กฎหมายธุรกิจและองค์กร',
    'กฎหมายแรงงานและการจ้างงาน',
    'คดีแพ่งและพาณิชย์',
    'กฎหมายครอบครัวและมรดก',
    'กฎหมายอาญา',
    'กฎหมายที่ดินและอสังหาริมทรัพย์',
    'คำพิพากษาศาลฎีกาและแนววิเคราะห์',
    'กฎหมายภาษีอากรและศุลกากร',
    'ข่าวสารและกิจกรรมสำนักงาน'
  ];

  const existing = articles.find(a => a.id === editingArticleId);

  const [title, setTitle] = useState(existing?.title || '');
  const [slug, setSlug] = useState(existing?.slug || '');
  const [summary, setSummary] = useState(existing?.summary || '');
  const [content, setContent] = useState(existing?.content || '');
  const [category, setCategory] = useState(existing?.category || 'กฎหมายธุรกิจและองค์กร');
  const [author, setAuthor] = useState(existing?.author || 'นายหงษ์หยก ธนสิทธิ์');
  const [authorRole, setAuthorRole] = useState(
    existing?.authorRole || PRESET_AUTHOR_ROLES[existing?.author || ''] || 'Senior Partner และผู้บริหารสำนักกฎหมาย'
  );
  const [isCustomAuthor, setIsCustomAuthor] = useState<boolean>(
    existing ? !PRESET_AUTHORS.some(p => existing.author.includes(p)) : false
  );
  const [isCustomCategory, setIsCustomCategory] = useState<boolean>(
    existing ? !PRESET_CATEGORIES.includes(existing.category) : false
  );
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
  const [mediaPickerTarget, setMediaPickerTarget] = useState<'cover' | 'content'>('cover');
  const [coverFit, setCoverFit] = useState<'original' | 'contain' | 'cover'>(
    existing?.coverFit || 'original'
  );
  const [coverWidth, setCoverWidth] = useState<'standard' | 'wide' | 'full'>(
    existing?.coverWidth || 'wide'
  );
  const [previewFullRatio, setPreviewFullRatio] = useState<boolean>(true);
  const [viewsCount, setViewsCount] = useState<number>(existing?.views || 0);

  const insertMarkdown = (before: string, after: string = '', defaultText: string = '') => {
    setContent(prev => {
      const textarea = document.getElementById('article-content-textarea') as HTMLTextAreaElement | null;
      if (!textarea) return prev + before + defaultText + after;
      const start = textarea.selectionStart ?? prev.length;
      const end = textarea.selectionEnd ?? prev.length;
      const selected = prev.substring(start, end) || defaultText;
      const replacement = before + selected + after;
      setTimeout(() => {
        textarea.focus();
        const cursor = start + before.length + selected.length;
        textarea.setSelectionRange(cursor, cursor);
      }, 50);
      return prev.substring(0, start) + replacement + prev.substring(end);
    });
  };

  useEffect(() => {
    if (existing) {
      setTitle(existing.title);
      setSlug(existing.slug);
      setSummary(existing.summary);
      setContent(existing.content);
      setCategory(existing.category);
      setAuthor(existing.author);
      setAuthorRole(existing.authorRole || PRESET_AUTHOR_ROLES[existing.author] || '');
      const isKnownAuthor = PRESET_AUTHORS.some(p => existing.author.includes(p)) ||
        (orgMembers && orgMembers.some(m => existing.author.includes(m.name)));
      setIsCustomAuthor(!isKnownAuthor);
      setIsCustomCategory(!PRESET_CATEGORIES.includes(existing.category));
      setCoverImage(existing.coverImage);
      setCoverFit(existing.coverFit || 'original');
      setCoverWidth(existing.coverWidth || 'wide');
      setIsPublished(existing.isPublished);
      setIsFeatured(existing.isFeatured || false);
      setTags(existing.tags || []);
      setViewsCount(existing.views || 0);
    } else {
      setTitle('');
      setSlug('');
      setSummary('');
      setContent('');
      setCategory('กฎหมายธุรกิจและองค์กร');
      setAuthor('นายหงษ์หยก ธนสิทธิ์');
      setAuthorRole('Senior Partner และผู้บริหารสำนักกฎหมาย');
      setIsCustomAuthor(false);
      setIsCustomCategory(false);
      setCoverFit('original');
      setCoverWidth('wide');
      setIsPublished(true);
      setIsFeatured(false);
      setTags(['กฎหมาย']);
      setViewsCount(0);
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
      authorRole: authorRole.trim() || (isCustomAuthor ? 'ผู้ดูแลระบบ (Admin)' : 'คณะทนายความ HONGYOK LAW'),
      coverImage,
      coverFit,
      coverWidth,
      tags,
      isPublished: publishState,
      isFeatured,
      views: Math.max(0, Number(viewsCount) || 0),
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
                onClick={() => insertMarkdown('**', '**', 'ข้อความตัวหนา')}
                title="ตัวหนา (Bold)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs cursor-pointer"
              >
                <b>B</b>
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('*', '*', 'ข้อความตัวเอียง')}
                title="ตัวเอียง (Italic)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] italic text-xs font-serif cursor-pointer"
              >
                <i>I</i>
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('<u>', '</u>', 'ข้อความขีดเส้นใต้')}
                title="ขีดเส้นใต้"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] underline text-xs cursor-pointer"
              >
                <u>U</u>
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                onClick={() => insertMarkdown('\n# ', '\n', 'หัวข้อหลักระดับ 1')}
                title="หัวข้อหลัก H1"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs cursor-pointer"
              >
                H1
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('\n## ', '\n', 'หัวข้อรองระดับ 2')}
                title="หัวข้อรอง H2"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs cursor-pointer"
              >
                H2
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('\n### ', '\n', 'หัวข้อย่อยระดับ 3')}
                title="หัวข้อย่อย H3"
                className="px-2 py-1 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] font-bold text-xs cursor-pointer"
              >
                H3
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                onClick={() => insertMarkdown('\n> ', '\n', 'ข้อความอ้างอิงหรือคำพิพากษาศาล')}
                title="ข้อความอ้างอิง (Quote)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">format_quote</span>
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('\n- ', '\n', 'รายการข้อ')}
                title="รายการสัญลักษณ์ (Bullet List)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">format_list_bulleted</span>
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('\n1. ', '\n', 'ข้อที่ 1')}
                title="รายการลำดับเลข (Numbered List)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">format_list_numbered</span>
              </button>
              <span className="w-[1px] h-4 bg-[#d6dfd9] mx-1"></span>
              <button
                type="button"
                onClick={() => insertMarkdown('[', '](https://example.com)', 'ข้อความลิงก์')}
                title="แทรกลิงก์ (Link)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">link</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaPickerTarget('content');
                  setShowMediaPicker(true);
                }}
                title="แทรกรูปภาพในเนื้อหาบทความ (Insert Image)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] text-[#0b4f52] font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">image</span>
                <span className="text-[11px] hidden sm:inline">แทรกรูป</span>
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown('\n| หัวข้อ 1 | หัวข้อ 2 |\n|---|---|\n| ข้อมูล A | ข้อมูล B |\n', '', '')}
                title="แทรกตาราง (Table)"
                className="p-1.5 rounded hover:bg-[#e9e5dc] hover:text-[#0b4f52] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">table_chart</span>
              </button>
            </div>

            {/* Content Textarea */}
            <div className="p-6">
              <textarea
                id="article-content-textarea"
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

            <div className="pt-3 border-t border-[#f0eee8] space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-hanken font-bold text-[#0b4f52] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">visibility</span>
                  <span>ยอดเข้าชมบทความ (Views)</span>
                </label>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-medium">
                  +1 อัตโนมัติเมื่อมีคนอ่าน
                </span>
              </div>
              <input
                type="number"
                min="0"
                value={viewsCount}
                onChange={e => setViewsCount(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-mono font-bold text-[#0b4f52] focus:outline-none"
              />
              <p className="text-[10px] text-[#717973] font-hanken leading-relaxed">
                ระบบจะนับยอดวิวเพิ่มอัตโนมัติทุกครั้งที่มีผู้เปิดอ่านจริง หรือสามารถปรับตัวเลขเริ่มต้นได้ตามต้องการ
              </p>
            </div>
          </div>

          {/* Card 2: Author Selection */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
                ผู้เขียนบทความ (Author Attribution)
              </h3>
              {!isCustomAuthor ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomAuthor(true);
                    if (!authorRole || authorRole === 'Senior Partner และผู้บริหารสำนักกฎหมาย') {
                      setAuthorRole('ผู้ดูแลระบบ (Admin)');
                    }
                  }}
                  className="text-[11px] font-hanken font-bold text-[#b58428] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[13px]">edit</span>
                  <span>ระบุอื่นๆ / พิมพ์เอง</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomAuthor(false);
                    if (!author) setAuthor('นายหงษ์หยก ธนสิทธิ์');
                    setAuthorRole(PRESET_AUTHOR_ROLES['นายหงษ์หยก ธนสิทธิ์'] || 'Senior Partner และผู้บริหารสำนักกฎหมาย');
                  }}
                  className="text-[11px] font-hanken font-bold text-[#0b4f52] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[13px]">list</span>
                  <span>เลือกจากรายชื่อ</span>
                </button>
              )}
            </div>

            {!isCustomAuthor ? (
              <div className="space-y-2">
                <select
                  value={author}
                  onChange={e => {
                    if (e.target.value === '__custom__') {
                      setIsCustomAuthor(true);
                      if (!authorRole || authorRole === 'Senior Partner และผู้บริหารสำนักกฎหมาย') {
                        setAuthorRole('ผู้ดูแลระบบ (Admin)');
                      }
                    } else {
                      const val = e.target.value;
                      setAuthor(val);
                      const orgMatch = orgMembers?.find(m => m.name === val);
                      if (orgMatch) {
                        setAuthorRole(orgMatch.roleTh || orgMatch.role);
                      } else if (PRESET_AUTHOR_ROLES[val]) {
                        setAuthorRole(PRESET_AUTHOR_ROLES[val]);
                      }
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none cursor-pointer"
                >
                  <optgroup label="ทนายความและผู้บริหารสำนัก">
                    <option value="ดร. กรกนก รัตนสุวรรณ">ดร. กรกนก รัตนสุวรรณ (Partner M&amp;A)</option>
                    <option value="นายหงษ์หยก ธนสิทธิ์">นายหงษ์หยก ธนสิทธิ์ (Senior Partner)</option>
                    <option value="ทนายเกียรติศักดิ์ วงศ์พิสิฐ">ทนายเกียรติศักดิ์ วงศ์พิสิฐ (Head of Litigation)</option>
                    <option value="ทนายวรภัทร ชลธิชา">ทนายวรภัทร ชลธิชา (Head of Labor &amp; Estate)</option>
                    <option value="นิติกรพิมลพร สิทธิเวช">นิติกรพิมลพร สิทธิเวช (Contract Specialist)</option>
                  </optgroup>
                  {orgMembers && orgMembers.length > 0 && (
                    <optgroup label="สมาชิกทีมในโครงสร้างองค์กร">
                      {orgMembers.map(m => (
                        <option key={m.id} value={m.name}>
                          {m.name} ({m.roleTh || m.role})
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <option value="__custom__">✍️ อื่นๆ (เลือกเพื่อพิมพ์ระบุผู้เขียนและตำแหน่งเอง...)</option>
                </select>

                {/* Current Role Indicator */}
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#faf8f2] border border-[#e7e4dc] text-xs font-hanken">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="text-[#717973] text-[11px] shrink-0">ตำแหน่ง:</span>
                    <span className="font-semibold text-[#0b4f52] truncate">{authorRole || 'คณะทนายความประจำสำนัก'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCustomAuthor(true)}
                    className="text-[11px] text-[#b58428] font-medium hover:underline shrink-0 ml-2 cursor-pointer"
                  >
                    ปรับตำแหน่ง
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 p-3.5 rounded-xl bg-[#faf8f2] border border-[#0b4f52]/20 animate-fadeIn">
                {/* Header Notice */}
                <div className="flex items-center justify-between pb-2 border-b border-[#e7e4dc]">
                  <span className="text-xs font-bold text-[#0b4f52] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-[#b58428]">badge</span>
                    <span>ระบุผู้เขียนและตำแหน่ง (สำหรับแอดมินหรือบุคคลภายนอก)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomAuthor(false);
                      if (!author) setAuthor('นายหงษ์หยก ธนสิทธิ์');
                      setAuthorRole(PRESET_AUTHOR_ROLES['นายหงษ์หยก ธนสิทธิ์'] || 'Senior Partner และผู้บริหารสำนักกฎหมาย');
                    }}
                    className="text-[11px] text-[#717973] hover:text-[#0b4f52] hover:underline cursor-pointer"
                  >
                    เลือกจากรายชื่อ
                  </button>
                </div>

                {/* 1. Author Name */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-hanken font-bold text-[#414943]">
                      ชื่อผู้เขียน / ผู้ลงบทความ <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setAuthor('ผู้ดูแลระบบ (Admin)');
                          setAuthorRole('ผู้ดูแลระบบเว็บไซต์และสื่อสารองค์กร');
                        }}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#d6dfd9] hover:border-[#b58428] text-[#556059] font-medium cursor-pointer"
                      >
                        + แอดมิน
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthor('ทีมงาน HONGYOK LAW');
                          setAuthorRole('กองบรรณาธิการข่าวสารและสื่อสารองค์กร');
                        }}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#d6dfd9] hover:border-[#b58428] text-[#556059] font-medium cursor-pointer"
                      >
                        + กองบรรณาธิการ
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={author}
                    onChange={e => setAuthor(e.target.value)}
                    placeholder="พิมพ์ชื่อ เช่น ผู้ดูแลระบบ, แอดมินสำนักงาน, ทนายสมเกียรติ..."
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-1 focus:ring-[#0b4f52] focus:border-[#0b4f52]"
                    autoFocus
                  />
                </div>

                {/* 2. Author Role / Position */}
                <div>
                  <label className="block text-[11px] font-hanken font-bold text-[#414943] mb-1">
                    ตำแหน่ง / บทบาทของผู้เขียน (Role / Position) <span className="text-[#b58428] font-normal">*สำคัญสำหรับแอดมิน</span>
                  </label>
                  <input
                    type="text"
                    value={authorRole}
                    onChange={e => setAuthorRole(e.target.value)}
                    placeholder="ระบุตำแหน่ง เช่น ผู้ดูแลระบบ (Admin), ทีมสื่อสารองค์กร, ทนายความพิเศษ..."
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-1 focus:ring-[#0b4f52] focus:border-[#0b4f52]"
                  />

                  {/* Quick Role Preset Pills */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-[#717973] font-medium mr-1">ตำแหน่งยอดนิยม:</span>
                    {[
                      'ผู้ดูแลระบบ (Admin)',
                      'แอดมินเพจและเว็บไซต์สำนักงาน',
                      'กองบรรณาธิการข่าวสาร',
                      'ทีมสื่อสารองค์กร (PR Team)',
                      'ทนายความรับเชิญ',
                      'ที่ปรึกษากฎหมายพิเศษ'
                    ].map(preset => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAuthorRole(preset)}
                        className={`text-[10px] px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                          authorRole === preset
                            ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-semibold'
                            : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52] hover:text-[#0b4f52]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card 3: Featured Cover Image & Display Sizing */}
          <div className="bg-white p-5 rounded-xl border border-[#e7e4dc] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#f0eee8]">
              <div>
                <h3 className="font-syne text-sm font-bold text-[#0b4f52]">
                  ภาพหน้าปกบทความ (Cover Image)
                </h3>
                <p className="text-[11px] text-[#717973] font-hanken">
                  ปรับพื้นที่แสดงผลให้กว้างหรือเท่าขนาดจริงของภาพได้
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMediaPickerTarget('cover');
                  setShowMediaPicker(true);
                }}
                className="text-[11px] font-hanken font-bold text-[#0b4f52] hover:text-[#b58428] flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">photo_library</span>
                <span>เลือกจากคลัง</span>
              </button>
            </div>

            {/* Preview Box with Aspect Ratio Toggle */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-hanken text-[#556059]">
                <span className="font-semibold">ตัวอย่างการแสดงผล:</span>
                <button
                  type="button"
                  onClick={() => setPreviewFullRatio(!previewFullRatio)}
                  className="text-[#0b4f52] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <span className="material-symbols-outlined text-[13px]">
                    {previewFullRatio ? 'crop' : 'fit_screen'}
                  </span>
                  <span>{previewFullRatio ? 'ดูแบบครอบตัด' : 'ดูสัดส่วนจริงเต็มรูป'}</span>
                </button>
              </div>

              <div
                className={`rounded-lg overflow-hidden border border-[#e7e4dc] transition-all relative flex items-center justify-center ${
                  previewFullRatio
                    ? 'min-h-40 max-h-72 bg-[#1b2522]'
                    : 'h-36 bg-[#faf8f2]'
                }`}
              >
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
                      className={`transition-all duration-200 ${
                        previewFullRatio
                          ? 'w-full max-h-64 object-contain mx-auto p-1'
                          : 'w-full h-full object-cover'
                      }`}
                    />
                    {coverError && (
                      <div className="absolute inset-0 bg-amber-50/90 p-3 flex flex-col items-center justify-center text-center">
                        <span className="material-symbols-outlined text-amber-600 text-[22px]">broken_image</span>
                        <p className="text-[11px] font-bold text-amber-900 mt-1">รูปภาพโหลดไม่ขึ้น</p>
                        <p className="text-[10px] text-amber-700">ลิงก์อาจถูกตั้งค่าเป็นส่วนตัว หรือไม่ใช่ไฟล์ภาพโดยตรง</p>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-black/65 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded">
                      {coverFit === 'original' ? 'ขนาดจริงไม่ตัดขอบ' : coverFit === 'cover' ? 'ครอบตัด' : 'พอดีกรอบ'}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-xs text-[#717973] font-hanken p-4 text-center">
                    <span className="material-symbols-outlined text-2xl text-[#d6dfd9] mb-1">image</span>
                    <span>ยังไม่ได้ระบุรูปภาพหน้าปก</span>
                  </div>
                )}
              </div>
            </div>

            {/* Display Area & Proportions Settings */}
            <div className="p-3 rounded-lg bg-[#fbf9f4] border border-[#e7e4dc] space-y-3">
              <div>
                <label className="block text-[11px] font-hanken font-bold text-[#0b4f52] mb-1.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">width</span>
                  <span>ความกว้างของพื้นที่แสดงภาพ (Display Area Width)</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCoverWidth('standard')}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-hanken font-medium border text-center transition-all cursor-pointer ${
                      coverWidth === 'standard'
                        ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-bold shadow-xs'
                        : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52]'
                    }`}
                  >
                    <div>มาตรฐาน</div>
                    <div className="text-[9px] opacity-75 font-mono">896px</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoverWidth('wide')}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-hanken font-medium border text-center transition-all cursor-pointer ${
                      coverWidth === 'wide'
                        ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-bold shadow-xs'
                        : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52]'
                    }`}
                  >
                    <div>กว้างพิเศษ ⭐</div>
                    <div className="text-[9px] opacity-75 font-mono">1152px (แนะนำ)</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoverWidth('full')}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-hanken font-medium border text-center transition-all cursor-pointer ${
                      coverWidth === 'full'
                        ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-bold shadow-xs'
                        : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52]'
                    }`}
                  >
                    <div>เต็มจอ</div>
                    <div className="text-[9px] opacity-75 font-mono">1280px</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-hanken font-bold text-[#0b4f52] mb-1.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">aspect_ratio</span>
                  <span>สัดส่วนภาพและการตัดขอบ (Proportion & Crop)</span>
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCoverFit('original')}
                    className={`px-2.5 py-1.5 rounded-md text-[11px] font-hanken font-medium border text-left transition-all cursor-pointer ${
                      coverFit === 'original'
                        ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-bold shadow-xs'
                        : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52]'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">check_circle</span>
                      <span>ขนาดจริง 100% ไม่ตัดขอบ ⭐</span>
                    </div>
                    <div className="text-[9px] opacity-80 mt-0.5">ตัวหนังสือและหัวข้อไม่หลุดเฟรม</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoverFit('cover')}
                    className={`px-2.5 py-1.5 rounded-md text-[11px] font-hanken font-medium border text-left transition-all cursor-pointer ${
                      coverFit === 'cover'
                        ? 'bg-[#0b4f52] text-white border-[#0b4f52] font-bold shadow-xs'
                        : 'bg-white text-[#556059] border-[#d6dfd9] hover:border-[#0b4f52]'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">crop</span>
                      <span>ครอบตัดเป็นแบนเนอร์</span>
                    </div>
                    <div className="text-[9px] opacity-80 mt-0.5">ฟิตขอบตามความสูงแนวนอน</div>
                  </button>
                </div>
              </div>

              <div className="p-2.5 rounded-md bg-[#faf8f2] border border-[#e7e4dc] text-[11px] font-hanken text-[#0b4f52] leading-relaxed flex items-start gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#b58428] shrink-0 mt-0.5">tips_and_updates</span>
                <span>
                  <strong>คำแนะนำ:</strong> เมื่อลงภาพคำพิพากษาศาลฎีกา หรืออินโฟกราฟิกที่มีข้อความสำคัญด้านบน ให้เลือก <strong>"ขนาดจริง 100% ไม่ตัดขอบ"</strong> และ <strong>"กว้างพิเศษ"</strong> ภาพจะขยายเต็มพื้นที่และแสดงเนื้อหาครบถ้วนตามไฟล์ที่นำมาลง
                </span>
              </div>
            </div>

            {/* Input & Upload */}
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
                  placeholder="วาง URL รูปภาพ (รองรับ Google Drive, Dropbox, เว็บไซต์ภายนอก)..."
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
                  <div>
                    <h3 className="font-syne text-base font-bold text-[#0b4f52]">
                      {mediaPickerTarget === 'content'
                        ? 'แทรกรูปภาพในเนื้อหาบทความ'
                        : 'เลือกรูปภาพหน้าปกบทความ (Cover Image)'}
                    </h3>
                    <p className="text-xs text-[#717973] font-hanken">
                      คลิกเลือกรูปที่ต้องการเพื่อนำไปใช้งานทันที
                    </p>
                  </div>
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
                        if (mediaPickerTarget === 'content') {
                          insertMarkdown(`\n\n![${asset.title}](`, `)\n\n`, asset.url);
                        } else {
                          setCoverImage(asset.url);
                          setCoverError(false);
                          setCoverWarning(null);
                        }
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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-hanken font-bold text-[#717973]">
                  หมวดหมู่หลัก (Category)
                </label>
                {!isCustomCategory ? (
                  <button
                    type="button"
                    onClick={() => setIsCustomCategory(true)}
                    className="text-[11px] font-hanken font-bold text-[#b58428] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">add</span>
                    <span>พิมพ์หมวดหมู่อื่นๆ</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomCategory(false);
                      if (!category) setCategory('กฎหมายธุรกิจและองค์กร');
                    }}
                    className="text-[11px] font-hanken font-bold text-[#0b4f52] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">list</span>
                    <span>เลือกจากรายการ</span>
                  </button>
                )}
              </div>

              {!isCustomCategory ? (
                <select
                  value={category}
                  onChange={e => {
                    if (e.target.value === '__custom__') {
                      setIsCustomCategory(true);
                    } else {
                      setCategory(e.target.value);
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken text-[#1b1c19] focus:outline-none cursor-pointer"
                >
                  <optgroup label="หมวดหมู่หลักของสำนัก">
                    <option value="กฎหมายธุรกิจและองค์กร">กฎหมายธุรกิจและองค์กร</option>
                    <option value="กฎหมายแรงงานและการจ้างงาน">กฎหมายแรงงานและการจ้างงาน</option>
                    <option value="คดีแพ่งและพาณิชย์">คดีแพ่งและพาณิชย์</option>
                    <option value="กฎหมายครอบครัวและมรดก">กฎหมายครอบครัวและมรดก</option>
                  </optgroup>
                  <optgroup label="หมวดหมู่กฎหมายทั่วไป">
                    <option value="กฎหมายอาญา">กฎหมายอาญา</option>
                    <option value="กฎหมายที่ดินและอสังหาริมทรัพย์">กฎหมายที่ดินและอสังหาริมทรัพย์</option>
                    <option value="คำพิพากษาศาลฎีกาและแนววิเคราะห์">คำพิพากษาศาลฎีกาและแนววิเคราะห์</option>
                    <option value="กฎหมายภาษีอากรและศุลกากร">กฎหมายภาษีอากรและศุลกากร</option>
                    <option value="ข่าวสารและกิจกรรมสำนักงาน">ข่าวสารและกิจกรรมสำนักงาน</option>
                  </optgroup>
                  <option value="__custom__">✍️ อื่นๆ (เลือกเพื่อพิมพ์ระบุหมวดหมู่ใหม่เอง...)</option>
                </select>
              ) : (
                <div className="space-y-1.5 animate-fadeIn">
                  <input
                    type="text"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    placeholder="พิมพ์ชื่อหมวดหมู่ใหม่ เช่น กฎหมายอาญา, กฎหมายล้มละลาย..."
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#0b4f52] text-xs font-hanken text-[#1b1c19] focus:outline-none focus:ring-1 focus:ring-[#0b4f52]"
                    autoFocus
                  />
                  <div className="flex items-center justify-between text-[10px] text-[#717973] font-hanken">
                    <span className="text-[#b58428] font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">edit_note</span>
                      <span>กำลังระบุหมวดหมู่ใหม่แบบกำหนดเอง</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomCategory(false);
                        if (!category) setCategory('กฎหมายธุรกิจและองค์กร');
                      }}
                      className="text-[#0b4f52] hover:underline cursor-pointer"
                    >
                      กลับไปเลือกจากรายการ
                    </button>
                  </div>
                </div>
              )}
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
