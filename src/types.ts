export type PublicPageTab = 'home' | 'services' | 'organization-chart' | 'articles' | 'contact' | 'article-detail';

export type AdminTab = 'dashboard' | 'articles' | 'editor' | 'organization' | 'media' | 'inbox' | 'roles' | 'settings';

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  date: string;
  coverImage: string;
  tags: string[];
  views: number;
  isPublished: boolean;
  isFeatured?: boolean;
  readTimeMinutes: number;
  status?: 'published' | 'draft' | 'in_review';
  coverFit?: 'original' | 'contain' | 'cover';
  coverWidth?: 'standard' | 'wide' | 'full';
}

export interface PracticeArea {
  id: string;
  title: string;
  titleEn: string;
  categoryTag: string;
  iconName: string;
  description: string;
  details?: string[];
  cases?: string[];
  isFeatured?: boolean;
}

export interface OrgMember {
  id: string;
  order: number;
  name: string;
  nameEn: string;
  role: string;
  roleTh: string;
  department: 'executive' | 'corporate' | 'litigation' | 'labor' | 'advisory';
  departmentLabel: string;
  reportsTo: string;
  reportsToLabel: string;
  degree: string;
  avatar: string;
  expYears?: number;
  isDisplayed: boolean;
  badge?: string;
  bio?: string;
  initials?: string;
  email?: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  title: string;
  dimensions: string;
  sizeStr: string;
  category: 'banner' | 'logo' | 'portrait' | 'location' | 'article' | 'contract' | 'seal';
  categoryLabel: string;
  url: string;
  usageLabel: string;
  uploadDate: string;
}

export interface InquiryMessage {
  id: string;
  clientName: string;
  company?: string;
  phone: string;
  email: string;
  category: string;
  urgency: 'high' | 'urgent' | 'normal';
  urgencyLabel: string;
  subject: string;
  message: string;
  receivedAt: string;
  receivedTime: string;
  unread: boolean;
  starred?: boolean;
  isTrash?: boolean;
  labels?: string[];
  status: 'pending' | 'in_progress' | 'scheduled' | 'replied' | 'closed';
  statusLabel: string;
  assignedLawyer: string;
  urgencyIndex: number;
  attachments?: { name: string; size: string; type: string }[];
  internalNotes?: { author: string; text: string; time: string; tag?: string }[];
}

export interface OfficeContactInfo {
  firmNameTh: string;
  firmNameEn: string;
  phone: string;
  hotline: string;
  email: string;
  lineId: string;
  address: string;
  workingHours: string;
  courtHours: string;
}

