import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  increment,
  deleteDoc,
  collection,
  onSnapshot
} from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import type { Article, OrgMember, InquiryMessage, MediaAsset } from '../types';
import firebaseConfigData from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp({
  apiKey: firebaseConfigData.apiKey,
  authDomain: firebaseConfigData.authDomain,
  projectId: firebaseConfigData.projectId,
  storageBucket: firebaseConfigData.storageBucket,
  messagingSenderId: firebaseConfigData.messagingSenderId,
  appId: firebaseConfigData.appId
});

export const db = getFirestore(
  app,
  firebaseConfigData.firestoreDatabaseId && firebaseConfigData.firestoreDatabaseId.trim() !== ''
    ? firebaseConfigData.firestoreDatabaseId
    : undefined
);

export const auth = getAuth(app);

// Sign in anonymously to establish an authenticated session
signInAnonymously(auth).catch((err) => {
  console.warn('Firebase anonymous sign-in error:', err);
});

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test as mandated by Firebase Skill
export async function testFirebaseConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firebase Firestore connection verified.');
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      return false;
    }
    return true;
  }
}

// ================= SEEDING =================
export async function seedFirestoreIfEmpty(
  initialArticles: Article[],
  initialMembers: OrgMember[],
  initialInquiries: InquiryMessage[],
  initialMedia: MediaAsset[]
): Promise<void> {
  try {
    // 1. Check if database has already been seeded in the past
    const seedMetaRef = doc(db, 'system_meta', 'seeding_status');
    const seedMetaSnap = await getDoc(seedMetaRef);
    if (seedMetaSnap.exists() && seedMetaSnap.data()?.seeded === true) {
      console.log('[Firebase] Database already initialized previously. Seed check locked.');
      return;
    }

    // 2. Secondary check: local browser storage flag to prevent resetting deleted items
    const localSeeded = typeof window !== 'undefined' && localStorage.getItem('hongyok_seeded_v2') === 'true';
    if (localSeeded) {
      console.log('[Firebase] Local seed flag exists. Setting remote lock and skipping re-seed.');
      await setDoc(seedMetaRef, { seeded: true, seededAt: new Date().toISOString() }, { merge: true });
      return;
    }

    console.log('[Firebase] Initializing database for the first time...');

    // Check articles: only seed if remote collection is empty
    const artSnap = await getDocs(collection(db, 'articles'));
    if (artSnap.empty && initialArticles.length > 0) {
      console.log('[Firebase] Seeding initial articles to Firestore...');
      for (const art of initialArticles) {
        await setDoc(doc(db, 'articles', art.id), {
          ...art,
          updatedAt: new Date().toISOString()
        });
      }
    }

    // Check org_members: only seed if remote collection is empty
    const orgSnap = await getDocs(collection(db, 'org_members'));
    if (orgSnap.empty && initialMembers.length > 0) {
      console.log('[Firebase] Seeding initial team members to Firestore...');
      for (const mem of initialMembers) {
        await setDoc(doc(db, 'org_members', mem.id), {
          ...mem,
          updatedAt: new Date().toISOString()
        });
      }
    }

    // Check media
    const mediaSnap = await getDocs(collection(db, 'media'));
    if (mediaSnap.empty && initialMedia.length > 0) {
      console.log('[Firebase] Seeding initial media to Firestore...');
      for (const m of initialMedia) {
        await setDoc(doc(db, 'media', m.id), {
          ...m,
          updatedAt: new Date().toISOString()
        });
      }
    }

    // Check inquiries
    const inqSnap = await getDocs(collection(db, 'inquiries'));
    if (inqSnap.empty && initialInquiries.length > 0) {
      console.log('[Firebase] Seeding initial inquiries to Firestore...');
      for (const inq of initialInquiries) {
        await setDoc(doc(db, 'inquiries', inq.id), {
          ...inq,
          updatedAt: new Date().toISOString()
        });
      }
    }

    // Lock seeding permanently so future deletions won't be re-populated
    await setDoc(seedMetaRef, {
      seeded: true,
      seededAt: new Date().toISOString()
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('hongyok_seeded_v2', 'true');
    }
    console.log('[Firebase] Initial database seeding completed and locked.');
  } catch (err) {
    console.warn('[Firebase] Non-blocking seeding error:', err);
  }
}

// ================= ARTICLES =================
export async function syncArticleToFirestore(article: Article): Promise<void> {
  const path = `articles/${article.id}`;
  try {
    await setDoc(doc(db, 'articles', article.id), {
      ...article,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function incrementArticleViewsInFirestore(articleId: string): Promise<void> {
  const path = `articles/${articleId}`;
  try {
    await updateDoc(doc(db, 'articles', articleId), {
      views: increment(1),
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.warn(`[Firebase] incrementArticleViews notice for ${path}:`, error);
  }
}

export async function deleteArticleFromFirestore(id: string): Promise<void> {
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
    console.log(`[Firebase] Article ${id} deleted successfully from Firestore`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ================= ORG MEMBERS =================
export async function syncOrgMemberToFirestore(member: OrgMember): Promise<void> {
  const path = `org_members/${member.id}`;
  try {
    await setDoc(doc(db, 'org_members', member.id), {
      ...member,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteOrgMemberFromFirestore(id: string): Promise<void> {
  const path = `org_members/${id}`;
  try {
    await deleteDoc(doc(db, 'org_members', id));
    console.log(`[Firebase] OrgMember ${id} deleted successfully from Firestore`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ================= INQUIRIES =================
export async function syncInquiryToFirestore(inquiry: InquiryMessage): Promise<void> {
  const path = `inquiries/${inquiry.id}`;
  try {
    await setDoc(doc(db, 'inquiries', inquiry.id), {
      ...inquiry,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteInquiryFromFirestore(id: string): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
    console.log(`[Firebase] Inquiry ${id} deleted successfully from Firestore`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ================= MEDIA =================
export async function syncMediaAssetToFirestore(asset: MediaAsset): Promise<void> {
  const path = `media/${asset.id}`;
  try {
    await setDoc(doc(db, 'media', asset.id), {
      ...asset,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMediaAssetFromFirestore(id: string): Promise<void> {
  const path = `media/${id}`;
  try {
    await deleteDoc(doc(db, 'media', id));
    console.log(`[Firebase] Media ${id} deleted successfully from Firestore`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ================= ANNUAL VISITS (REAL-TIME SITE STATS) =================
export async function getOrInitAnnualVisitsInFirestore(): Promise<number> {
  const currentYear = new Date().getFullYear();
  const ref = doc(db, 'system_meta', 'annual_visits');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      // First visit ever: start counting fresh at 1
      await setDoc(ref, {
        year: currentYear,
        totalVisits: 1,
        lastVisitedAt: new Date().toISOString()
      });
      return 1;
    } else {
      const data = snap.data();
      if (data?.year !== currentYear) {
        // New calendar year: reset to 1
        await setDoc(ref, {
          year: currentYear,
          totalVisits: 1,
          lastVisitedAt: new Date().toISOString()
        });
        return 1;
      }
      return data?.totalVisits ?? 1;
    }
  } catch (error) {
    console.warn('[Firebase] getOrInitAnnualVisits notice:', error);
    return 1;
  }
}

export async function incrementAnnualVisitsInFirestore(): Promise<number> {
  const currentYear = new Date().getFullYear();
  const ref = doc(db, 'system_meta', 'annual_visits');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        year: currentYear,
        totalVisits: 1,
        lastVisitedAt: new Date().toISOString()
      });
      return 1;
    }
    const data = snap.data();
    if (data?.year !== currentYear) {
      await setDoc(ref, {
        year: currentYear,
        totalVisits: 1,
        lastVisitedAt: new Date().toISOString()
      });
      return 1;
    }
    await updateDoc(ref, {
      totalVisits: increment(1),
      lastVisitedAt: new Date().toISOString()
    });
    return (data?.totalVisits ?? 0) + 1;
  } catch (error) {
    console.warn('[Firebase] incrementAnnualVisits notice:', error);
    return 1;
  }
}

export async function resetAnnualVisitsInFirestore(newCount: number = 1): Promise<void> {
  const currentYear = new Date().getFullYear();
  const ref = doc(db, 'system_meta', 'annual_visits');
  try {
    await setDoc(ref, {
      year: currentYear,
      totalVisits: Math.max(1, newCount),
      lastVisitedAt: new Date().toISOString(),
      resetAt: new Date().toISOString()
    });
  } catch (error) {
    console.warn('[Firebase] resetAnnualVisits notice:', error);
  }
}
