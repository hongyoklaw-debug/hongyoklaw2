import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Article,
  PracticeArea,
  OrgMember,
  MediaAsset,
  InquiryMessage,
  OfficeContactInfo,
  PublicPageTab,
  AdminTab
} from '../types';
import {
  INITIAL_ARTICLES,
  INITIAL_CONTACT_INFO,
  INITIAL_ORG_MEMBERS,
  INITIAL_MEDIA_ASSETS,
  INITIAL_INQUIRIES,
  INITIAL_PRACTICE_AREAS
} from '../data/mockData';
import {
  db,
  testFirebaseConnection,
  seedFirestoreIfEmpty,
  syncArticleToFirestore,
  incrementArticleViewsInFirestore,
  deleteArticleFromFirestore,
  syncOrgMemberToFirestore,
  deleteOrgMemberFromFirestore,
  syncInquiryToFirestore,
  deleteInquiryFromFirestore,
  syncMediaAssetToFirestore,
  deleteMediaAssetFromFirestore,
  getOrInitAnnualVisitsInFirestore,
  incrementAnnualVisitsInFirestore,
  resetAnnualVisitsInFirestore
} from '../lib/firebase';
import { collection, onSnapshot, doc, getDoc, setDoc } from 'firebase/firestore';

interface LawAppContextType {
  // Navigation & Page State
  activeTab: PublicPageTab;
  setActiveTab: (tab: PublicPageTab) => void;
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article | null) => void;
  viewArticleDetail: (article: Article) => void;

  // Annual Site Visits
  annualVisits: number;
  resetAnnualVisits: (newCount?: number) => Promise<void>;

  // View Mode & Admin
  viewMode: 'website' | 'admin';
  setViewMode: (mode: 'website' | 'admin') => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  editingArticleId: string | null;
  setEditingArticleId: (id: string | null) => void;
  isAdmin: boolean;
  loginAdmin: (email: string, password: string, remember?: boolean) => boolean;
  changeAdminPassword: (newPassword: string) => Promise<boolean>;
  logoutAdmin: () => void;

  // Firebase & Cloud SQL Status
  isFirebaseConnected: boolean;
  firebaseProject: string;
  isCloudSqlConnected: boolean;

  // Core Data
  contactInfo: OfficeContactInfo;
  updateContactInfo: (info: Partial<OfficeContactInfo>) => void;
  practiceAreas: PracticeArea[];

  // Articles
  articles: Article[];
  addArticle: (data: Partial<Article>) => Article;
  updateArticle: (id: string, data: Partial<Article>) => void;
  deleteArticle: (id: string) => Promise<void>;
  batchDeleteArticles: (ids: string[]) => Promise<void>;
  incrementArticleViews: (id: string) => void;

  // Org Members
  orgMembers: OrgMember[];
  addOrgMember: (data: Partial<OrgMember>) => OrgMember;
  updateOrgMember: (id: string, data: Partial<OrgMember>) => void;
  deleteOrgMember: (id: string) => Promise<void>;
  reorderOrgMembers: (members: OrgMember[]) => void;

  // Media
  mediaAssets: MediaAsset[];
  addMediaAsset: (asset: Partial<MediaAsset>) => void;
  updateMediaAsset: (id: string, data: Partial<MediaAsset>) => void;
  deleteMediaAsset: (id: string) => Promise<void>;

  // Inquiries
  inquiries: InquiryMessage[];
  addInquiry: (data: {
    clientName: string;
    company?: string;
    phone: string;
    email?: string;
    category: string;
    message: string;
  }) => InquiryMessage;
  updateInquiryStatus: (id: string, status: InquiryMessage['status'], label?: string) => void;
  assignInquiryLawyer: (id: string, lawyer: string) => void;
  addInquiryNote: (id: string, noteText: string, author?: string) => void;
  markInquiryRead: (id: string) => void;
  markInquiryUnread: (id: string) => void;
  toggleStarInquiry: (id: string) => void;
  batchMarkInquiriesRead: (ids: string[], read: boolean) => void;
  batchDeleteInquiries: (ids: string[]) => Promise<void>;
  moveToTrash: (id: string) => void;
  restoreFromTrash: (id: string) => void;
  deleteInquiry: (id: string) => Promise<void>;
}

const STORAGE_KEY_ARTICLES = 'hongyok_articles_v2';
const STORAGE_KEY_ORG = 'hongyok_org_v2';
const STORAGE_KEY_MEDIA = 'hongyok_media_v2';
const STORAGE_KEY_INQUIRIES = 'hongyok_inquiries_v2';
const STORAGE_KEY_ADMIN = 'hongyok_admin_session_v2';
const STORAGE_KEY_CONTACT = 'hongyok_contact_v5';

const LawAppContext = createContext<LawAppContextType | undefined>(undefined);

export const LawAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<PublicPageTab>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('article')) return 'article-detail';
      const tabParam = params.get('tab') as PublicPageTab;
      if (tabParam && ['home', 'services', 'organization-chart', 'articles', 'contact'].includes(tabParam)) {
        return tabParam;
      }
    } catch {}
    return 'home';
  });

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const articleParam = params.get('article');
      if (articleParam) {
        const saved = localStorage.getItem(STORAGE_KEY_ARTICLES);
        const list: Article[] = saved ? JSON.parse(saved) : INITIAL_ARTICLES;
        const found = list.find(a => a.slug === articleParam || a.id === articleParam);
        if (found) return found;
      }
    } catch {}
    return INITIAL_ARTICLES[0];
  });

  const [viewMode, setViewMode] = useState<'website' | 'admin'>('website');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [editingArticleId, setEditingArticleId] = useState<string | null>('art-m-and-a');
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(false);
  const [isCloudSqlConnected, setIsCloudSqlConnected] = useState<boolean>(false);
  const firebaseProject = 'industrial-pathway-zvxch';

  const [articles, setArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ARTICLES);
      if (saved) {
        const parsed: Article[] = JSON.parse(saved);
        return parsed.map((art, idx) => ({
          ...art,
          coverImage:
            art.coverImage ||
            INITIAL_ARTICLES[idx]?.coverImage ||
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ'
        }));
      }
    } catch {}
    return INITIAL_ARTICLES;
  });

  const [orgMembers, setOrgMembers] = useState<OrgMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ORG);
      if (saved) {
        const parsed: OrgMember[] = JSON.parse(saved);
        return parsed.map((m, idx) => ({
          ...m,
          avatar:
            m.avatar ||
            INITIAL_ORG_MEMBERS[idx]?.avatar ||
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA'
        }));
      }
    } catch {}
    return INITIAL_ORG_MEMBERS;
  });

  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MEDIA);
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_MEDIA_ASSETS;
  });

  const [inquiries, setInquiries] = useState<InquiryMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INQUIRIES);
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_INQUIRIES;
  });

  const [contactInfo, setContactInfo] = useState<OfficeContactInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONTACT);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          (parsed.address && parsed.address.includes('สาทร')) ||
          (parsed.phone && (parsed.phone.includes('02-123-4567') || parsed.phone.includes('080'))) ||
          !parsed.phone?.includes('095')
        ) {
          return INITIAL_CONTACT_INFO;
        }
        return { ...INITIAL_CONTACT_INFO, ...parsed };
      }
    } catch {}
    return INITIAL_CONTACT_INFO;
  });
  const [practiceAreas] = useState<PracticeArea[]>(INITIAL_PRACTICE_AREAS);

  const [customPassword, setCustomPassword] = useState<string>(() => {
    try {
      return localStorage.getItem('hongyok_custom_pwd') || '';
    } catch {
      return '';
    }
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_ADMIN) === 'true' || sessionStorage.getItem(STORAGE_KEY_ADMIN) === 'true';
    } catch {
      return false;
    }
  });

  // Annual Real-Time Site Visits (counting fresh from 1)
  const currentYear = new Date().getFullYear();
  const STORAGE_KEY_ANNUAL_VISITS = `hongyok_annual_visits_${currentYear}`;
  const SESSION_KEY_VISIT_COUNTED = `hongyok_session_visit_${currentYear}`;

  const [annualVisits, setAnnualVisits] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ANNUAL_VISITS);
      if (saved) {
        const val = parseInt(saved, 10);
        return isNaN(val) ? 1 : Math.max(1, val);
      }
    } catch {}
    return 1;
  });

  const resetAnnualVisits = async (newCount: number = 1): Promise<void> => {
    const count = Math.max(1, newCount);
    setAnnualVisits(count);
    try {
      localStorage.setItem(STORAGE_KEY_ANNUAL_VISITS, String(count));
      await resetAnnualVisitsInFirestore(count);
    } catch (err) {
      console.warn('[Visit Tracker] Reset error:', err);
    }
  };

  // Test Firebase connection & initialize real-time synchronization
  useEffect(() => {
    let unsubscribeArticles: (() => void) | undefined;
    let unsubscribeOrg: (() => void) | undefined;
    let unsubscribeInquiries: (() => void) | undefined;
    let unsubscribeMedia: (() => void) | undefined;
    let unsubscribeVisits: (() => void) | undefined;

    const setupFirebase = async () => {
      const connected = await testFirebaseConnection();
      setIsFirebaseConnected(connected);

      // Seed initial mock data if remote Firestore collections are completely empty
      await seedFirestoreIfEmpty(
        INITIAL_ARTICLES,
        INITIAL_ORG_MEMBERS,
        INITIAL_INQUIRIES,
        INITIAL_MEDIA_ASSETS
      );

      // Realtime listener for Annual Visits Counter
      try {
        unsubscribeVisits = onSnapshot(doc(db, 'system_meta', 'annual_visits'), (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            if (data?.year === currentYear && typeof data?.totalVisits === 'number') {
              setAnnualVisits(data.totalVisits);
              try {
                localStorage.setItem(STORAGE_KEY_ANNUAL_VISITS, String(data.totalVisits));
              } catch {}
            }
          }
        }, (err) => console.warn('[Firebase] Annual visits snapshot notice:', err));
      } catch (err) {
        console.warn('[Firebase] Annual visits subscription error:', err);
      }

      // Record real visit in this session if not yet recorded
      const alreadyCountedInSession = typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY_VISIT_COUNTED) === 'true';
      if (!alreadyCountedInSession) {
        try {
          sessionStorage.setItem(SESSION_KEY_VISIT_COUNTED, 'true');
          const newCount = await incrementAnnualVisitsInFirestore();
          setAnnualVisits(newCount);
          localStorage.setItem(STORAGE_KEY_ANNUAL_VISITS, String(newCount));
        } catch (err) {
          console.warn('[Visit Tracker] Record error:', err);
        }
      } else {
        try {
          const currentCount = await getOrInitAnnualVisitsInFirestore();
          setAnnualVisits(currentCount);
          localStorage.setItem(STORAGE_KEY_ANNUAL_VISITS, String(currentCount));
        } catch {}
      }

      // Realtime listener for Articles
      try {
        unsubscribeArticles = onSnapshot(collection(db, 'articles'), (snapshot) => {
          const loaded = snapshot.docs.map(doc => doc.data() as Article);
          // Sort newest first by date or timestamp or id
          loaded.sort((a, b) => {
            const timeA = (a as any).updatedAt || (a as any).createdAt || a.id;
            const timeB = (b as any).updatedAt || (b as any).createdAt || b.id;
            return String(timeB).localeCompare(String(timeA));
          });
          setArticles(loaded);
        }, (err) => console.warn('[Firebase] Articles snapshot notice:', err));
      } catch (err) {
        console.warn('[Firebase] Articles subscription error:', err);
      }

      // Realtime listener for Organization Members
      try {
        unsubscribeOrg = onSnapshot(collection(db, 'org_members'), (snapshot) => {
          const loaded = snapshot.docs.map(doc => doc.data() as OrgMember);
          loaded.sort((a, b) => (a.order || 0) - (b.order || 0));
          setOrgMembers(loaded);
        }, (err) => console.warn('[Firebase] Org snapshot notice:', err));
      } catch (err) {
        console.warn('[Firebase] Org subscription error:', err);
      }

      // Realtime listener for Inquiries
      try {
        unsubscribeInquiries = onSnapshot(collection(db, 'inquiries'), (snapshot) => {
          const loaded = snapshot.docs.map(doc => doc.data() as InquiryMessage);
          setInquiries(loaded);
        }, (err) => console.warn('[Firebase] Inquiries snapshot notice:', err));
      } catch (err) {
        console.warn('[Firebase] Inquiries subscription error:', err);
      }

      // Realtime listener for Media Assets
      try {
        unsubscribeMedia = onSnapshot(collection(db, 'media'), (snapshot) => {
          const loaded = snapshot.docs.map(doc => doc.data() as MediaAsset);
          setMediaAssets(loaded);
        }, (err) => console.warn('[Firebase] Media snapshot notice:', err));
      } catch (err) {
        console.warn('[Firebase] Media subscription error:', err);
      }

      // Sync Admin Password from Firestore if customized
      try {
        const authSnap = await getDoc(doc(db, 'system_meta', 'admin_auth'));
        if (authSnap.exists() && authSnap.data()?.password) {
          const remotePwd = authSnap.data()?.password;
          setCustomPassword(remotePwd);
          localStorage.setItem('hongyok_custom_pwd', remotePwd);
        }
      } catch {}
      // Check Cloud SQL Connectivity
      try {
        const sqlRes = await fetch('/api/sql/status');
        if (sqlRes.ok) {
          const sqlJson = await sqlRes.json();
          if (sqlJson.status === 'ok') {
            setIsCloudSqlConnected(true);
            console.log('[Cloud SQL] PostgreSQL instance connected in region asia-southeast1');
          }
        }
      } catch (err) {
        console.warn('[Cloud SQL] Status check notice:', err);
      }
    };

    setupFirebase();

    return () => {
      if (unsubscribeArticles) unsubscribeArticles();
      if (unsubscribeOrg) unsubscribeOrg();
      if (unsubscribeInquiries) unsubscribeInquiries();
      if (unsubscribeMedia) unsubscribeMedia();
      if (unsubscribeVisits) unsubscribeVisits();
    };
  }, []);

  // LocalStorage sync
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ARTICLES, JSON.stringify(articles));
    } catch {}
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ORG, JSON.stringify(orgMembers));
    } catch {}
  }, [orgMembers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MEDIA, JSON.stringify(mediaAssets));
    } catch {}
  }, [mediaAssets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
    } catch {}
  }, [inquiries]);

  // Clean storage if admin logs out
  useEffect(() => {
    if (!isAdmin) {
      try {
        localStorage.removeItem(STORAGE_KEY_ADMIN);
        sessionStorage.removeItem(STORAGE_KEY_ADMIN);
      } catch {}
    }
  }, [isAdmin]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONTACT, JSON.stringify(contactInfo));
    } catch {}
  }, [contactInfo]);

  const incrementArticleViews = (articleId: string) => {
    if (!articleId) return;

    // Prevent counting the same visitor repeatedly in the same browser session
    const sessionKey = `viewed_art_${articleId}`;
    try {
      if (sessionStorage.getItem(sessionKey)) {
        return; // Already recorded in this browser session
      }
      sessionStorage.setItem(sessionKey, '1');
    } catch {}

    // Immediately increment local UI state
    setArticles(prev => prev.map(a => {
      if (a.id === articleId) {
        return { ...a, views: (a.views || 0) + 1 };
      }
      return a;
    }));

    if (selectedArticle && selectedArticle.id === articleId) {
      setSelectedArticle(prev => prev ? { ...prev, views: (prev.views || 0) + 1 } : null);
    }

    // Increment in Firestore
    incrementArticleViewsInFirestore(articleId);
  };

  const setActiveTab = (tabOrUpdater: PublicPageTab | ((prev: PublicPageTab) => PublicPageTab)) => {
    setActiveTabState(prev => {
      const nextTab = typeof tabOrUpdater === 'function' ? tabOrUpdater(prev) : tabOrUpdater;
      try {
        const url = new URL(window.location.href);
        if (nextTab !== 'article-detail') {
          url.searchParams.delete('article');
          if (nextTab === 'home') {
            url.searchParams.delete('tab');
          } else {
            url.searchParams.set('tab', nextTab);
          }
          window.history.pushState({ tab: nextTab }, '', url.toString());
        }
      } catch (err) {
        console.warn('[Router] URL sync error:', err);
      }
      return nextTab;
    });
  };

  const viewArticleDetail = (article: Article) => {
    setSelectedArticle(article);
    setActiveTabState('article-detail');
    incrementArticleViews(article.id);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('tab');
      url.searchParams.set('article', article.slug || article.id);
      window.history.pushState({ articleId: article.id, tab: 'article-detail' }, '', url.toString());
    } catch (err) {
      console.warn('[Router] URL sync error:', err);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Synchronize article and tabs from URL when browser back/forward buttons are clicked
  useEffect(() => {
    const handlePopState = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const articleParam = params.get('article');
        if (articleParam) {
          const found = articles.find(a => a.slug === articleParam || a.id === articleParam);
          if (found) {
            setSelectedArticle(found);
            setActiveTabState('article-detail');
            return;
          }
        }
        const tabParam = params.get('tab') as PublicPageTab;
        if (tabParam && ['home', 'services', 'organization-chart', 'articles', 'contact'].includes(tabParam)) {
          setActiveTabState(tabParam);
        } else {
          setActiveTabState('home');
        }
      } catch {}
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [articles]);

  // When remote articles update, ensure active article is matched if URL has ?article=...
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const articleParam = params.get('article');
      if (articleParam && articles.length > 0) {
        const found = articles.find(a => a.slug === articleParam || a.id === articleParam);
        if (found) {
          setSelectedArticle(found);
          setActiveTabState('article-detail');
        }
      }
    } catch {}
  }, [articles]);

  const loginAdmin = (inputEmail: string, inputPassword: string, remember: boolean = false): boolean => {
    const cleanEmail = (inputEmail || '').trim().toLowerCase();
    const cleanPass = (inputPassword || '').trim();

    if (!cleanEmail || !cleanPass) return false;

    // Check valid admin accounts
    const validEmails = ['hongyoklaw@gmail.com', 'admin@hongyoklaw.com', 'admin'];
    if (!validEmails.includes(cleanEmail)) {
      return false;
    }

    // Check password against custom password if configured, or default system passwords
    const effectiveCustomPwd = customPassword || localStorage.getItem('hongyok_custom_pwd');
    let isPassValid = false;
    if (effectiveCustomPwd) {
      isPassValid = cleanPass === effectiveCustomPwd;
    } else {
      isPassValid = (cleanPass === 'admin123' || cleanPass === 'hongyoklaw' || cleanPass === 'Hongyok@2026');
    }

    if (isPassValid) {
      setIsAdmin(true);
      setViewMode('admin');
      try {
        if (remember) {
          localStorage.setItem(STORAGE_KEY_ADMIN, 'true');
          sessionStorage.removeItem(STORAGE_KEY_ADMIN);
        } else {
          sessionStorage.setItem(STORAGE_KEY_ADMIN, 'true');
          localStorage.removeItem(STORAGE_KEY_ADMIN);
        }
      } catch {}
      return true;
    }
    return false;
  };

  const changeAdminPassword = async (newPassword: string): Promise<boolean> => {
    if (!newPassword || newPassword.trim().length < 6) return false;
    const clean = newPassword.trim();
    setCustomPassword(clean);
    try {
      localStorage.setItem('hongyok_custom_pwd', clean);
      await setDoc(doc(db, 'system_meta', 'admin_auth'), {
        password: clean,
        updatedAt: Date.now(),
        updatedBy: 'Admin'
      }, { merge: true });
    } catch (err) {
      console.warn('[Firebase] Could not save password remotely, saved locally:', err);
    }
    return true;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    setViewMode('website');
    try {
      localStorage.removeItem(STORAGE_KEY_ADMIN);
      sessionStorage.removeItem(STORAGE_KEY_ADMIN);
    } catch {}
  };

  const updateContactInfo = (info: Partial<OfficeContactInfo>) => {
    setContactInfo(prev => ({ ...prev, ...info }));
  };

  // Article CRUD
  const addArticle = (data: Partial<Article>): Article => {
    const timestamp = Date.now();
    const newArt: Article = {
      id: data.id || `art-${timestamp}`,
      title: data.title?.trim() || 'บทความใหม่',
      slug: data.slug?.trim() || `article-${timestamp}`,
      summary: data.summary?.trim() || '',
      content: data.content || '',
      category: data.category || 'กฎหมายธุรกิจและองค์กร',
      author: data.author?.trim() || 'ทนายหงษ์หยก ธนสิทธิ์',
      authorRole: data.authorRole || 'หัวหน้าสำนักกฎหมาย HONGYOK LAW',
      authorAvatar: data.authorAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA',
      date: data.date || new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }),
      coverImage: data.coverImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ',
      tags: data.tags && data.tags.length > 0 ? data.tags : ['กฎหมาย', 'HONGYOKLAW'],
      views: data.views || 0,
      isPublished: data.isPublished !== undefined ? data.isPublished : true,
      isFeatured: data.isFeatured || false,
      readTimeMinutes: data.readTimeMinutes || Math.max(3, Math.ceil((data.content?.length || 500) / 500)),
      status: data.status || (data.isPublished !== false ? 'published' : 'draft')
    };

    // Immediately update state so it appears in the table right away
    setArticles(prev => [newArt, ...prev.filter(a => a.id !== newArt.id)]);

    // Sync to Firestore
    syncArticleToFirestore(newArt)
      .then(() => console.log(`[Firebase] Article ${newArt.id} created successfully in Firestore`))
      .catch(err => console.warn('[Firebase] syncArticle error:', err));

    // Sync to Cloud SQL (PostgreSQL)
    fetch('/api/sql/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newArt)
    }).catch(err => console.warn('[Cloud SQL] Article save notice:', err));

    return newArt;
  };

  const updateArticle = (id: string, data: Partial<Article>) => {
    let updated: Article | null = null;
    setArticles(prev => prev.map(a => {
      if (a.id === id) {
        updated = { ...a, ...data };
        return updated;
      }
      return a;
    }));
    if (updated) {
      syncArticleToFirestore(updated)
        .then(() => console.log(`[Firebase] Article ${id} updated in Firestore`))
        .catch(err => console.warn('[Firebase] updateArticle error:', err));
    }
    if (selectedArticle && selectedArticle.id === id) {
      setSelectedArticle(prev => prev ? { ...prev, ...data } : null);
    }
  };

  const deleteArticle = async (id: string): Promise<void> => {
    // 1. Immediately remove from local UI state and localStorage
    setArticles(prev => {
      const next = prev.filter(a => a.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY_ARTICLES, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (selectedArticle?.id === id) {
      setSelectedArticle(null);
    }
    // 2. Delete permanently from Firebase Firestore
    try {
      await deleteArticleFromFirestore(id);
      console.log(`[Firebase] Article ${id} permanently removed from Firestore`);
    } catch (err) {
      console.error('[Firebase] deleteArticle error:', err);
      throw err;
    }
  };

  const batchDeleteArticles = async (ids: string[]): Promise<void> => {
    if (!ids.length) return;
    // 1. Remove from local UI immediately and localStorage
    setArticles(prev => {
      const next = prev.filter(a => !ids.includes(a.id));
      try {
        localStorage.setItem(STORAGE_KEY_ARTICLES, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (selectedArticle && ids.includes(selectedArticle.id)) {
      setSelectedArticle(null);
    }
    // 2. Delete each from Firestore
    await Promise.all(
      ids.map(id => deleteArticleFromFirestore(id))
    );
  };

  // Org Member CRUD
  const addOrgMember = (data: Partial<OrgMember>): OrgMember => {
    const newMember: OrgMember = {
      id: `staff-${Date.now()}`,
      order: data.order || (orgMembers.length + 1),
      name: data.name || 'ทนายความใหม่',
      nameEn: data.nameEn || 'New Counsel',
      role: data.role || 'Associate',
      roleTh: data.roleTh || 'ทนายความประจำสำนัก',
      department: data.department || 'litigation',
      departmentLabel: data.departmentLabel || 'ฝ่ายคดีความและการระงับข้อพิพาท',
      reportsTo: data.reportsTo || 'md-hongyok',
      reportsToLabel: data.reportsToLabel || 'นายหงษ์หยก ธนสิทธิ์',
      degree: data.degree || 'น.บ. เนติบัณฑิตไทย',
      avatar:
        data.avatar ||
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA',
      initials: data.name ? data.name.slice(0, 2) : 'ทน',
      expYears: data.expYears || 3,
      isDisplayed: true,
      bio: data.bio || ''
    };
    setOrgMembers(prev => [...prev, newMember]);
    syncOrgMemberToFirestore(newMember).catch(err => console.warn('[Firebase] syncOrgMember error:', err));
    return newMember;
  };

  const updateOrgMember = (id: string, data: Partial<OrgMember>) => {
    let updated: OrgMember | null = null;
    setOrgMembers(prev => prev.map(m => {
      if (m.id === id) {
        updated = { ...m, ...data };
        return updated;
      }
      return m;
    }));
    if (updated) {
      syncOrgMemberToFirestore(updated).catch(err => console.warn('[Firebase] updateOrgMember error:', err));
    }
  };

  const deleteOrgMember = async (id: string): Promise<void> => {
    setOrgMembers(prev => {
      const next = prev.filter(m => m.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY_ORG, JSON.stringify(next));
      } catch {}
      return next;
    });
    try {
      await deleteOrgMemberFromFirestore(id);
      console.log(`[Firebase] OrgMember ${id} permanently removed from Firestore`);
    } catch (err) {
      console.error('[Firebase] deleteOrgMember error:', err);
      throw err;
    }
  };

  const reorderOrgMembers = (members: OrgMember[]) => {
    setOrgMembers(members);
    members.forEach(m => {
      syncOrgMemberToFirestore(m).catch(err => console.warn('[Firebase] syncOrgMember error:', err));
    });
  };

  // Media CRUD
  const addMediaAsset = (asset: Partial<MediaAsset>) => {
    const newAsset: MediaAsset = {
      id: `media-${Date.now()}`,
      filename: asset.filename || 'uploaded_image.png',
      title: asset.title || 'รูปภาพใหม่',
      dimensions: asset.dimensions || '1920 x 1080',
      sizeStr: asset.sizeStr || '1.5 MB',
      category: asset.category || 'article',
      categoryLabel: asset.categoryLabel || 'รูปภาพบทความ',
      url: asset.url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ',
      usageLabel: 'อัปโหลดใหม่',
      uploadDate: 'วันนี้'
    };
    setMediaAssets(prev => [newAsset, ...prev]);
    syncMediaAssetToFirestore(newAsset).catch(err => console.warn('[Firebase] syncMediaAsset error:', err));
  };

  const updateMediaAsset = (id: string, data: Partial<MediaAsset>) => {
    setMediaAssets(prev => {
      const next = prev.map(m => (m.id === id ? { ...m, ...data } : m));
      try {
        localStorage.setItem(STORAGE_KEY_MEDIA, JSON.stringify(next));
      } catch {}
      const updatedItem = next.find(m => m.id === id);
      if (updatedItem) {
        syncMediaAssetToFirestore(updatedItem).catch(err => console.warn('[Firebase] updateMediaAsset error:', err));
      }
      return next;
    });
  };

  const deleteMediaAsset = async (id: string): Promise<void> => {
    const targetAsset = mediaAssets.find(m => m.id === id);
    setMediaAssets(prev => {
      const next = prev.filter(m => m.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY_MEDIA, JSON.stringify(next));
      } catch {}
      return next;
    });

    // If any orgMember or article was using this media asset's URL, clear it
    if (targetAsset?.url) {
      setOrgMembers(prev => {
        let changed = false;
        const next = prev.map(member => {
          if (member.avatar === targetAsset.url) {
            changed = true;
            const updated = { ...member, avatar: '' };
            syncOrgMemberToFirestore(updated).catch(e => console.warn('[Firebase] auto-clear avatar error:', e));
            return updated;
          }
          return member;
        });
        if (changed) {
          try {
            localStorage.setItem(STORAGE_KEY_ORG, JSON.stringify(next));
          } catch {}
        }
        return next;
      });
    }

    try {
      await deleteMediaAssetFromFirestore(id);
    } catch (err) {
      console.error('[Firebase] deleteMediaAsset error:', err);
      throw err;
    }
  };

  // Inquiries CRUD
  const addInquiry = (data: {
    clientName: string;
    company?: string;
    phone: string;
    email?: string;
    category: string;
    message: string;
  }): InquiryMessage => {
    const now = new Date();
    const newInq: InquiryMessage = {
      id: `INQ-2024-${Math.floor(100 + Math.random() * 900)}`,
      clientName: data.clientName,
      company: data.company || 'บุคคลธรรมดา',
      phone: data.phone,
      email: data.email || 'client@domain.com',
      category: data.category,
      urgency: 'urgent',
      urgencyLabel: 'ด่วนมาก (Urgent)',
      subject: `ขอรับคำปรึกษาข้อกฎหมาย: ${data.category}`,
      message: data.message,
      receivedAt: now.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }),
      receivedTime: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} น.`,
      unread: true,
      status: 'pending',
      statusLabel: 'รอเปิดตรวจ',
      assignedLawyer: 'นายหงษ์หยก ธนสิทธิ์ (Managing Partner)',
      urgencyIndex: 85,
      internalNotes: [
        {
          author: 'ระบบอัตโนมัติ (Juris Bot)',
          text: `บันทึกคำขอปรึกษาจาก ${data.clientName} ทางหน้าเว็บไซต์เรียบร้อยแล้ว`,
          time: 'เมื่อสักครู่',
          tag: 'Web Form'
        }
      ]
    };
    setInquiries(prev => [newInq, ...prev]);
    syncInquiryToFirestore(newInq).catch(err => console.warn('[Firebase] syncInquiry error:', err));

    // Sync to Cloud SQL (PostgreSQL)
    fetch('/api/sql/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInq)
    }).catch(err => console.warn('[Cloud SQL] Inquiry save notice:', err));

    // Dispatch email notification via server API (Resend)
    fetch('/api/send-inquiry-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inquiryId: newInq.id,
        clientName: data.clientName,
        company: data.company,
        phone: data.phone,
        email: data.email,
        category: data.category,
        message: data.message
      })
    })
      .then(res => res.json())
      .then(result => {
        if (result?.sent) {
          console.log('[Email] Alert successfully sent to law firm email:', result.emailId);
        } else {
          console.log('[Email] Handled by server:', result?.message);
        }
      })
      .catch(err => {
        console.warn('[Email] Notification dispatch failed (non-blocking):', err);
      });

    return newInq;
  };

  const updateInquiryStatus = (id: string, status: InquiryMessage['status'], label?: string) => {
    const labelMap: Record<InquiryMessage['status'], string> = {
      pending: 'รอเปิดตรวจ',
      in_progress: 'กำลังติดต่อกลับเพื่อนัดหมาย',
      scheduled: 'นัดหมายลงปฏิทินเรียบร้อยแล้ว',
      replied: 'ตอบกลับแล้ว',
      closed: 'ปิดการสนทนาชั้นต้น'
    };
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = {
          ...inq,
          status,
          statusLabel: label || labelMap[status] || status
        };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] updateInquiryStatus error:', err));
    }
  };

  const assignInquiryLawyer = (id: string, lawyer: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, assignedLawyer: lawyer };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] assignLawyer error:', err));
    }
  };

  const addInquiryNote = (id: string, noteText: string, author = 'ทนายหงษ์หยก ธนสิทธิ์') => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} น.`;
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id !== id) return inq;
      const notes = inq.internalNotes ? [...inq.internalNotes] : [];
      notes.unshift({
        author,
        text: noteText,
        time: timeStr,
        tag: 'Manual Note'
      });
      updated = { ...inq, internalNotes: notes };
      return updated;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] addNote error:', err));
    }
  };

  const markInquiryRead = (id: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, unread: false };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] markRead error:', err));
    }
  };

  const markInquiryUnread = (id: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, unread: true };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] markUnread error:', err));
    }
  };

  const toggleStarInquiry = (id: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, starred: !inq.starred };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(err => console.warn('[Firebase] toggleStar error:', err));
    }
  };

  const batchMarkInquiriesRead = (ids: string[], read: boolean) => {
    setInquiries(prev => {
      const next = prev.map(inq => ids.includes(inq.id) ? { ...inq, unread: !read } : inq);
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(next));
      } catch {}
      return next;
    });
    ids.forEach(id => {
      const item = inquiries.find(i => i.id === id);
      if (item) {
        syncInquiryToFirestore({ ...item, unread: !read }).catch(() => {});
      }
    });
  };

  const moveToTrash = (id: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, isTrash: true };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(() => {});
    }
  };

  const restoreFromTrash = (id: string) => {
    let updated: InquiryMessage | null = null;
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        updated = { ...inq, isTrash: false };
        return updated;
      }
      return inq;
    }));
    if (updated) {
      syncInquiryToFirestore(updated).catch(() => {});
    }
  };

  const batchDeleteInquiries = async (ids: string[]): Promise<void> => {
    setInquiries(prev => {
      const next = prev.filter(inq => !ids.includes(inq.id));
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(next));
      } catch {}
      return next;
    });
    for (const id of ids) {
      try {
        await deleteInquiryFromFirestore(id);
      } catch (err) {
        console.warn('[Firebase] batchDeleteInquiry error:', id, err);
      }
    }
  };

  const deleteInquiry = async (id: string): Promise<void> => {
    setInquiries(prev => {
      const next = prev.filter(inq => inq.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(next));
      } catch {}
      return next;
    });
    try {
      await deleteInquiryFromFirestore(id);
    } catch (err) {
      console.error('[Firebase] deleteInquiry error:', err);
      throw err;
    }
  };

  return (
    <LawAppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedArticle,
        setSelectedArticle,
        viewArticleDetail,

        annualVisits,
        resetAnnualVisits,

        viewMode,
        setViewMode,
        adminTab,
        setAdminTab,
        editingArticleId,
        setEditingArticleId,
        isAdmin,
        loginAdmin,
        changeAdminPassword,
        logoutAdmin,

        isFirebaseConnected,
        firebaseProject,
        isCloudSqlConnected,

        contactInfo,
        updateContactInfo,
        practiceAreas,

        articles,
        addArticle,
        updateArticle,
        deleteArticle,
        batchDeleteArticles,
        incrementArticleViews,

        orgMembers,
        addOrgMember,
        updateOrgMember,
        deleteOrgMember,
        reorderOrgMembers,

        mediaAssets,
        addMediaAsset,
        updateMediaAsset,
        deleteMediaAsset,

        inquiries,
        addInquiry,
        updateInquiryStatus,
        assignInquiryLawyer,
        addInquiryNote,
        markInquiryRead,
        markInquiryUnread,
        toggleStarInquiry,
        batchMarkInquiriesRead,
        batchDeleteInquiries,
        moveToTrash,
        restoreFromTrash,
        deleteInquiry
      }}
    >
      {children}
    </LawAppContext.Provider>
  );
};

export const useLawApp = () => {
  const context = useContext(LawAppContext);
  if (!context) {
    throw new Error('useLawApp must be used within a LawAppProvider');
  }
  return context;
};
