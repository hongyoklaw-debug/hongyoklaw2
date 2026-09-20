import React, { useState } from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { MediaAsset } from '../../types';
import { normalizeImageUrl, readImageFile } from '../../utils/imageUtils';

export const AdminMediaView: React.FC = () => {
  const { mediaAssets, addMediaAsset, updateMediaAsset, deleteMediaAsset } = useLawApp();
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [filterType, setFilterType] = useState('all');
  
  // Add modal state
  const [isAdding, setIsAdding] = useState(false);
  const [inputMode, setInputMode] = useState<'upload' | 'url'>('upload');
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState<MediaAsset['category']>('article');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [previewDimensions, setPreviewDimensions] = useState('1920 x 1080');
  const [previewSizeStr, setPreviewSizeStr] = useState('1.2 MB');
  const [urlWarning, setUrlWarning] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Edit modal state
  const [editingMedia, setEditingMedia] = useState<MediaAsset | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editCategory, setEditCategory] = useState<MediaAsset['category']>('article');
  const [editInputMode, setEditInputMode] = useState<'upload' | 'url'>('url');
  const [editPreviewUrl, setEditPreviewUrl] = useState('');
  const [editWarning, setEditWarning] = useState<string | null>(null);

  // Delete modal state
  const [mediaToDelete, setMediaToDelete] = useState<MediaAsset | null>(null);

  // Failed image trackers
  const [erroredImages, setErroredImages] = useState<Record<string, boolean>>({});

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleImageError = (id: string) => {
    setErroredImages(prev => ({ ...prev, [id]: true }));
  };

  const handleImageSuccess = (id: string) => {
    setErroredImages(prev => ({ ...prev, [id]: false }));
  };

  // Handle URL change with auto-conversion
  const handleUrlInputChange = (val: string, isEdit = false) => {
    const normalized = normalizeImageUrl(val);
    if (isEdit) {
      setEditUrl(normalized.url);
      setEditPreviewUrl(normalized.url);
      setEditWarning(normalized.warning || null);
    } else {
      setNewUrl(normalized.url);
      setPreviewUrl(normalized.url);
      setUrlWarning(normalized.warning || null);
    }
  };

  // Handle file selection from computer
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const result = await readImageFile(file);
      if (isEdit) {
        setEditUrl(result.dataUrl);
        setEditPreviewUrl(result.dataUrl);
        setEditWarning(null);
      } else {
        setNewUrl(result.dataUrl);
        setPreviewUrl(result.dataUrl);
        setPreviewDimensions(result.dimensions);
        setPreviewSizeStr(result.sizeStr);
        if (!newTitle.trim()) {
          const nameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
          setNewTitle(nameWithoutExt);
        }
        setUrlWarning(null);
      }
    } catch (err: any) {
      alert(err.message || 'เกิดข้อผิดพลาดในการอ่านไฟล์รูปภาพ');
    } finally {
      setIsUploading(false);
    }
  };

  // Submit new media
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUrl = previewUrl.trim() || newUrl.trim();
    if (!newTitle.trim() || !finalUrl) {
      alert('กรุณาระบุชื่อรูปภาพและเลือกไฟล์หรือระบุ URL รูปภาพ');
      return;
    }

    const categoryLabels: Record<MediaAsset['category'], string> = {
      article: 'รูปภาพบทความ',
      portrait: 'รูปบุคลากร / ทนายความ',
      location: 'สำนักงานและสถานที่',
      logo: 'ตราสัญลักษณ์ / เอกลักษณ์',
      banner: 'ภาพแบนเนอร์หลัก',
      contract: 'เอกสารสัญญา',
      seal: 'ตรายางและตราประทับ'
    };

    addMediaAsset({
      title: newTitle.trim(),
      url: finalUrl,
      category: newCategory,
      categoryLabel: categoryLabels[newCategory] || 'รูปภาพทั่วไป',
      dimensions: previewDimensions,
      sizeStr: previewSizeStr
    });

    // Reset and close
    setNewTitle('');
    setNewUrl('');
    setPreviewUrl('');
    setUrlWarning(null);
    setIsAdding(false);
  };

  // Start editing a media asset
  const handleStartEdit = (media: MediaAsset) => {
    setEditingMedia(media);
    setEditTitle(media.title);
    setEditUrl(media.url);
    setEditPreviewUrl(media.url);
    setEditCategory(media.category);
    setEditInputMode('url');
    setEditWarning(null);
  };

  // Save edit changes
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMedia) return;
    const finalUrl = editPreviewUrl.trim() || editUrl.trim();
    if (!editTitle.trim() || !finalUrl) {
      alert('กรุณากรอกชื่อและระบุ URL รูปภาพ');
      return;
    }

    const categoryLabels: Record<MediaAsset['category'], string> = {
      article: 'รูปภาพบทความ',
      portrait: 'รูปบุคลากร / ทนายความ',
      location: 'สำนักงานและสถานที่',
      logo: 'ตราสัญลักษณ์ / เอกลักษณ์',
      banner: 'ภาพแบนเนอร์หลัก',
      contract: 'เอกสารสัญญา',
      seal: 'ตรายางและตราประทับ'
    };

    updateMediaAsset(editingMedia.id, {
      title: editTitle.trim(),
      url: finalUrl,
      category: editCategory,
      categoryLabel: categoryLabels[editCategory] || 'รูปภาพทั่วไป'
    });

    // Clear errored state for this media
    setErroredImages(prev => ({ ...prev, [editingMedia.id]: false }));
    setEditingMedia(null);
  };

  const filterOptions = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'article', label: 'บทความ' },
    { id: 'portrait', label: 'บุคลากร / ทนายความ' },
    { id: 'location', label: 'สำนักงาน / สถานที่' },
    { id: 'banner', label: 'แบนเนอร์' },
    { id: 'logo', label: 'ตราสัญลักษณ์' }
  ];

  const filtered = mediaAssets.filter(
    m => filterType === 'all' || m.category === filterType
  );

  return (
    <div className="p-6 lg:p-10 space-y-6 bg-[#faf8f2] min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e7e4dc]">
        <div>
          <h1 className="font-syne text-2xl lg:text-3xl font-bold text-[#0b4f52]">
            คลังรูปภาพและสื่อ (Media Asset Library)
          </h1>
          <p className="font-hanken text-xs sm:text-sm text-[#717973] mt-1">
            คลังภาพถ่ายสำนักงาน ภาพหน้าปกบทความ รูปโปรไฟล์ทนายความ และสื่อแบนเนอร์
          </p>
        </div>

        <button
          onClick={() => {
            setIsAdding(true);
            setNewTitle('');
            setNewUrl('');
            setPreviewUrl('');
            setUrlWarning(null);
            setInputMode('upload');
          }}
          className="px-5 py-2.5 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer self-start md:self-auto"
        >
          <span className="material-symbols-outlined text-[18px] text-[#efbf6a]">cloud_upload</span>
          <span>เพิ่มรูปภาพใหม่</span>
        </button>
      </div>

      {/* Helper Notification Banner */}
      <div className="bg-white rounded-xl border border-[#e7e4dc] p-4 flex items-start gap-3 shadow-2xs">
        <div className="w-8 h-8 rounded-lg bg-[#0b4f52]/10 text-[#0b4f52] flex items-center justify-center shrink-0 mt-0.5">
          <span className="material-symbols-outlined text-[18px]">info</span>
        </div>
        <div className="text-xs font-hanken text-[#556059] space-y-1">
          <p className="font-bold text-[#0b4f52]">คำแนะนำเกี่ยวกับการใส่รูปภาพ:</p>
          <p>
            • <strong>อัปโหลดจากเครื่องโดยตรง (แนะนำที่สุด):</strong> รองรับไฟล์ JPG, PNG, WebP, SVG ปลอดภัยและแสดงผลได้ทันที
          </p>
          <p>
            • <strong>หากนำลิงก์มาจาก Google Drive:</strong> ระบบจะแปลงเป็นลิงก์ภาพโดยตรง (Direct Image CDN) ให้อัตโนมัติ โดยไฟล์ใน Drive ต้องเปิดสิทธิ์เป็น "ทุกคนที่มีลิงก์สามารถดูได้"
          </p>
        </div>
      </div>

      {/* Add New Media Modal / Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl border-2 border-[#b58428] shadow-md space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#b58428]">add_photo_alternate</span>
              <h3 className="font-syne text-base font-bold text-[#0b4f52]">เพิ่มสื่อรูปภาพใหม่ลงคลัง</h3>
            </div>
            <button
              onClick={() => setIsAdding(false)}
              className="text-[#717973] hover:text-[#0b4f52] p-1 cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-2 border-b border-[#e7e4dc] pb-3">
            <button
              type="button"
              onClick={() => setInputMode('upload')}
              className={`px-4 py-2 rounded-lg text-xs font-hanken font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                inputMode === 'upload'
                  ? 'bg-[#0b4f52] text-white shadow-xs'
                  : 'bg-[#faf8f2] text-[#556059] hover:bg-[#f0eee8]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">upload_file</span>
              <span>1. เลือกไฟล์จากเครื่อง (แนะนำ)</span>
            </button>
            <button
              type="button"
              onClick={() => setInputMode('url')}
              className={`px-4 py-2 rounded-lg text-xs font-hanken font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                inputMode === 'url'
                  ? 'bg-[#0b4f52] text-white shadow-xs'
                  : 'bg-[#faf8f2] text-[#556059] hover:bg-[#f0eee8]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">link</span>
              <span>2. ระบุลิงก์รูปภาพ (URL)</span>
            </button>
          </div>

          <form onSubmit={handleAddMedia} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">
                  ชื่อรูปภาพ / คำอธิบาย <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="เช่น ภาพหน้าปกบทความสัญญาจ้างแรงงาน"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:border-[#0b4f52] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">หมวดหมู่รูปภาพ</label>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as MediaAsset['category'])}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:border-[#0b4f52] focus:outline-none"
                >
                  <option value="article">หน้าปกบทความ (Article)</option>
                  <option value="portrait">รูปบุคลากร / ทนายความ (Portrait)</option>
                  <option value="location">สำนักงานและสถานที่ (Location)</option>
                  <option value="banner">ภาพแบนเนอร์ (Banner)</option>
                  <option value="logo">ตราสัญลักษณ์ (Logo)</option>
                </select>
              </div>
            </div>

            {/* Upload File Mode */}
            {inputMode === 'upload' && (
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1.5">
                  เลือกไฟล์รูปภาพจากคอมพิวเตอร์ หรือ มือถือ
                </label>
                <div className="border-2 border-dashed border-[#c5cfc9] hover:border-[#0b4f52] rounded-xl p-6 bg-[#faf8f2] text-center transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => handleFileSelect(e, false)}
                    id="media-file-input"
                    className="hidden"
                  />
                  <label
                    htmlFor="media-file-input"
                    className="cursor-pointer flex flex-col items-center justify-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#0b4f52]/10 flex items-center justify-center text-[#0b4f52]">
                      <span className="material-symbols-outlined text-[26px]">add_photo_alternate</span>
                    </div>
                    <div>
                      <p className="text-xs font-hanken font-bold text-[#0b4f52]">
                        คลิกเพื่อเลือกไฟล์รูปภาพ หรือลากรูปมาวางที่นี่
                      </p>
                      <p className="text-[11px] font-hanken text-[#717973] mt-0.5">
                        รองรับไฟล์ JPG, PNG, WebP, SVG, GIF (ขนาดสูงสุด 10MB)
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* URL Mode */}
            {inputMode === 'url' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#0b4f52]">
                  URL รูปภาพ (Image Direct URL หรือ ลิงก์แชร์ Google Drive / Dropbox)
                </label>
                <input
                  type="text"
                  value={newUrl}
                  onChange={e => handleUrlInputChange(e.target.value, false)}
                  placeholder="https://... หรือ วางลิงก์ Google Drive ได้โดยตรง"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken font-mono focus:border-[#0b4f52] focus:outline-none"
                />
                {urlWarning && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-[11px] font-hanken text-amber-800 flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-amber-600 shrink-0 mt-0.5">warning</span>
                    <span>{urlWarning}</span>
                  </div>
                )}
                <p className="text-[11px] font-hanken text-[#717973]">
                  💡 หากใช้ลิงก์จาก Google Drive (เช่น https://drive.google.com/file/d/.../view) ระบบจะแปลงเป็น Direct Image CDN ให้อัตโนมัติ
                </p>
              </div>
            )}

            {/* Live Preview Box */}
            {previewUrl && (
              <div className="border border-[#e7e4dc] rounded-xl p-4 bg-[#faf8f2] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#0b4f52]">
                  <span>ตัวอย่างรูปภาพ (Live Preview):</span>
                  <span className="text-[11px] font-normal text-[#717973]">
                    {previewDimensions} • {previewSizeStr}
                  </span>
                </div>
                <div className="h-44 w-full bg-white rounded-lg border border-[#e7e4dc] overflow-hidden flex items-center justify-center relative">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                    onError={() => {
                      setUrlWarning('⚠️ ไม่สามารถโหลดรูปจาก URL นี้ได้ อาจเกิดจากลิงก์ติดรหัสผ่าน หรือไม่ใช่ไฟล์ภาพโดยตรง แนะนำให้สลับไปใช้แท็บ "เลือกไฟล์จากเครื่อง"');
                    }}
                    onLoad={() => setUrlWarning(null)}
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-[#f0eee8]">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="px-5 py-2 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[16px]">save</span>
                <span>บันทึกลงคลังรูปภาพ</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Media Modal */}
      {editingMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#e7e4dc] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#f0eee8]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0b4f52]">edit</span>
                <h3 className="font-syne text-base font-bold text-[#0b4f52]">แก้ไขรูปภาพ / เปลี่ยนลิงก์</h3>
              </div>
              <button
                onClick={() => setEditingMedia(null)}
                className="text-[#717973] hover:text-[#0b4f52] p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Mode switch for edit */}
            <div className="flex items-center gap-2 border-b border-[#e7e4dc] pb-2">
              <button
                type="button"
                onClick={() => setEditInputMode('upload')}
                className={`px-3 py-1.5 rounded-lg text-xs font-hanken font-bold cursor-pointer transition-colors ${
                  editInputMode === 'upload'
                    ? 'bg-[#0b4f52] text-white'
                    : 'bg-[#faf8f2] text-[#556059]'
                }`}
              >
                อัปโหลดไฟล์จากเครื่องใหม่
              </button>
              <button
                type="button"
                onClick={() => setEditInputMode('url')}
                className={`px-3 py-1.5 rounded-lg text-xs font-hanken font-bold cursor-pointer transition-colors ${
                  editInputMode === 'url'
                    ? 'bg-[#0b4f52] text-white'
                    : 'bg-[#faf8f2] text-[#556059]'
                }`}
              >
                ใส่ลิงก์ URL ใหม่
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">ชื่อรูปภาพ</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:border-[#0b4f52] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0b4f52] mb-1">หมวดหมู่</label>
                <select
                  value={editCategory}
                  onChange={e => setEditCategory(e.target.value as MediaAsset['category'])}
                  className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken focus:border-[#0b4f52] focus:outline-none"
                >
                  <option value="article">หน้าปกบทความ (Article)</option>
                  <option value="portrait">รูปบุคลากร / ทนายความ (Portrait)</option>
                  <option value="location">สำนักงานและสถานที่ (Location)</option>
                  <option value="banner">ภาพแบนเนอร์ (Banner)</option>
                  <option value="logo">ตราสัญลักษณ์ (Logo)</option>
                </select>
              </div>

              {editInputMode === 'upload' ? (
                <div>
                  <label className="block text-xs font-bold text-[#0b4f52] mb-1">เลือกไฟล์จากเครื่อง</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => handleFileSelect(e, true)}
                    className="w-full text-xs font-hanken file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0b4f52] file:text-white hover:file:bg-[#083e40] cursor-pointer"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-[#0b4f52] mb-1">URL รูปภาพ</label>
                  <input
                    type="text"
                    required
                    value={editUrl}
                    onChange={e => handleUrlInputChange(e.target.value, true)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-lg bg-[#faf8f2] border border-[#d6dfd9] text-xs font-hanken font-mono focus:border-[#0b4f52] focus:outline-none"
                  />
                  {editWarning && (
                    <p className="text-[11px] font-hanken text-amber-700 mt-1">{editWarning}</p>
                  )}
                </div>
              )}

              {/* Preview */}
              {editPreviewUrl && (
                <div className="border border-[#e7e4dc] rounded-xl p-3 bg-[#faf8f2]">
                  <p className="text-[11px] font-bold text-[#0b4f52] mb-1.5">ตัวอย่างรูปภาพที่แก้ไข:</p>
                  <div className="h-36 w-full bg-white rounded-lg border border-[#e7e4dc] overflow-hidden flex items-center justify-center">
                    <img
                      src={editPreviewUrl}
                      alt="Edit preview"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                      onError={() => {
                        setEditWarning('⚠️ ไม่สามารถโหลดรูปจากลิงก์นี้ได้ กรุณาตรวจสอบสิทธิ์การเข้าถึงหรืออัปโหลดจากเครื่องแทน');
                      }}
                      onLoad={() => setEditWarning(null)}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingMedia(null)}
                  className="px-4 py-2 rounded-lg border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0b4f52] hover:bg-[#083e40] text-white text-xs font-hanken font-bold shadow-xs cursor-pointer"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterOptions.map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-hanken font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              filterType === tab.id
                ? 'bg-[#0b4f52] text-white shadow-xs'
                : 'bg-white border border-[#e7e4dc] text-[#556059] hover:bg-[#faf8f2]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map(media => {
          const isErrored = erroredImages[media.id];

          return (
            <div
              key={media.id}
              className="bg-white rounded-xl border border-[#e7e4dc] overflow-hidden shadow-xs group flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              {/* Image Container with Fallback */}
              <div className="relative h-44 bg-[#faf8f2] overflow-hidden flex items-center justify-center">
                {isErrored ? (
                  <div className="p-4 text-center space-y-2 flex flex-col items-center justify-center w-full h-full bg-amber-50/50">
                    <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">broken_image</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-amber-900 font-hanken">รูปภาพไม่สามารถแสดงได้</p>
                      <p className="text-[10px] text-amber-700 font-hanken mt-0.5">
                        ลิงก์อาจถูกจำกัดสิทธิ์ หรือไม่ใช่ไฟล์ภาพ
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStartEdit(media)}
                      className="px-2.5 py-1 rounded bg-[#0b4f52] text-white text-[11px] font-bold font-hanken shadow-2xs hover:bg-[#083e40] cursor-pointer flex items-center gap-1 mt-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                      <span>แก้ไข / เปลี่ยนรูป</span>
                    </button>
                  </div>
                ) : media.url ? (
                  <img
                    alt={media.title}
                    src={media.url}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(media.id)}
                    onLoad={() => handleImageSuccess(media.id)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#717973] font-hanken">
                    ไม่มีรูปภาพ
                  </div>
                )}

                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-hanken backdrop-blur-2xs">
                  {media.category}
                </span>

                {/* Quick Edit Overlay Button */}
                <button
                  onClick={() => handleStartEdit(media)}
                  className="absolute top-2 right-2 p-1.5 rounded-md bg-white/90 text-[#0b4f52] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-xs cursor-pointer"
                  title="แก้ไขรูปภาพ"
                >
                  <span className="material-symbols-outlined text-[14px]">edit</span>
                </button>
              </div>

              {/* Card Meta & Controls */}
              <div className="p-3.5 space-y-2">
                <p className="font-syne text-xs font-bold text-[#0b4f52] truncate" title={media.title}>
                  {media.title}
                </p>

                <div className="flex items-center justify-between text-[10px] font-hanken text-[#717973]">
                  <span>{media.sizeStr || '1.2 MB'}</span>
                  <span>{media.dimensions || '1920 x 1080'}</span>
                </div>

                <div className="pt-2 border-t border-[#f0eee8] flex items-center justify-between">
                  <button
                    onClick={() => handleCopy(media.url)}
                    className="text-[11px] font-hanken text-[#0b4f52] font-semibold hover:text-[#b58428] flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {copiedUrl === media.url ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedUrl === media.url ? 'คัดลอกแล้ว' : 'คัดลอก URL'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleStartEdit(media)}
                      className="text-[#556059] hover:text-[#0b4f52] p-1 cursor-pointer"
                      title="แก้ไขข้อมูลหรือเปลี่ยนรูป"
                    >
                      <span className="material-symbols-outlined text-[16px]">edit</span>
                    </button>
                    <button
                      onClick={() => setMediaToDelete(media)}
                      className="text-red-400 hover:text-red-600 p-1 cursor-pointer"
                      title="ลบรูปภาพ"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmation Modal for Media Deletion */}
      {mediaToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-[#e7e4dc] space-y-4">
            <h3 className="font-syne text-base font-bold text-[#0b4f52]">
              ยืนยันการลบรูปภาพ
            </h3>
            <p className="text-xs font-hanken text-[#556059]">
              คุณต้องการลบรูปภาพ <strong>"{mediaToDelete.title}"</strong> ออกจากคลังใช่หรือไม่?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setMediaToDelete(null)}
                className="px-4 py-2 rounded-lg border border-[#d6dfd9] text-xs font-hanken font-bold text-[#556059] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteMediaAsset(mediaToDelete.id);
                  } catch (err) {
                    console.error('Delete error', err);
                  } finally {
                    setMediaToDelete(null);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-hanken font-bold shadow-xs cursor-pointer"
              >
                ลบรูปภาพ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
