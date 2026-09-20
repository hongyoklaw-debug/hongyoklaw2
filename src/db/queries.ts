import { db } from './index.ts';
import { inquiries, articles, orgMembers, mediaAssets } from './schema.ts';
import { eq, desc } from 'drizzle-orm';
import type { InquiryMessage, Article, OrgMember, MediaAsset } from '../types.ts';

// Inquiries Query Layer
export async function getSqlInquiries(): Promise<InquiryMessage[]> {
  try {
    const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
    return rows.map(r => ({
      id: r.id,
      clientName: r.clientName,
      company: r.company || undefined,
      phone: r.phone,
      email: r.email,
      category: r.category,
      urgency: (r.urgency as any) || 'normal',
      urgencyLabel: r.urgencyLabel,
      subject: r.subject,
      message: r.message,
      receivedAt: r.receivedAt,
      receivedTime: r.receivedTime,
      unread: r.unread,
      status: (r.status as any) || 'pending',
      statusLabel: r.statusLabel,
      assignedLawyer: r.assignedLawyer,
      urgencyIndex: r.urgencyIndex,
      attachments: (r.attachments as any) || [],
      internalNotes: (r.internalNotes as any) || [],
    }));
  } catch (error) {
    console.error('getSqlInquiries error:', error);
    throw new Error('Database query failed for inquiries.', { cause: error });
  }
}

export async function upsertSqlInquiry(item: InquiryMessage) {
  try {
    return await db.insert(inquiries).values({
      id: item.id,
      clientName: item.clientName,
      company: item.company || null,
      phone: item.phone,
      email: item.email,
      category: item.category,
      urgency: item.urgency,
      urgencyLabel: item.urgencyLabel,
      subject: item.subject,
      message: item.message,
      receivedAt: item.receivedAt,
      receivedTime: item.receivedTime,
      unread: item.unread,
      status: item.status,
      statusLabel: item.statusLabel,
      assignedLawyer: item.assignedLawyer,
      urgencyIndex: item.urgencyIndex,
      attachments: item.attachments || [],
      internalNotes: item.internalNotes || [],
      updatedAt: new Date(),
    }).onConflictDoUpdate({
      target: inquiries.id,
      set: {
        status: item.status,
        statusLabel: item.statusLabel,
        unread: item.unread,
        assignedLawyer: item.assignedLawyer,
        internalNotes: item.internalNotes || [],
        updatedAt: new Date(),
      }
    }).returning();
  } catch (error) {
    console.error('upsertSqlInquiry error:', error);
    throw new Error('Failed to save inquiry to SQL database.', { cause: error });
  }
}

// Articles Query Layer
export async function getSqlArticles(): Promise<Article[]> {
  try {
    const rows = await db.select().from(articles).orderBy(desc(articles.createdAt));
    return rows.map(r => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      summary: r.summary,
      content: r.content,
      category: r.category,
      author: r.author,
      authorRole: r.authorRole || undefined,
      authorAvatar: r.authorAvatar || undefined,
      date: r.date,
      coverImage: r.coverImage,
      tags: (r.tags as any) || [],
      views: r.views,
      isPublished: r.isPublished,
      isFeatured: r.isFeatured || false,
      readTimeMinutes: r.readTimeMinutes,
      status: (r.status as any) || 'published',
    }));
  } catch (error) {
    console.error('getSqlArticles error:', error);
    throw new Error('Database query failed for articles.', { cause: error });
  }
}

export async function upsertSqlArticle(article: Article) {
  try {
    return await db.insert(articles).values({
      id: article.id,
      title: article.title,
      slug: article.slug,
      summary: article.summary,
      content: article.content,
      category: article.category,
      author: article.author,
      authorRole: article.authorRole || null,
      authorAvatar: article.authorAvatar || null,
      date: article.date,
      coverImage: article.coverImage,
      tags: article.tags || [],
      views: article.views || 0,
      isPublished: article.isPublished,
      isFeatured: article.isFeatured || false,
      readTimeMinutes: article.readTimeMinutes || 5,
      status: article.status || 'published',
      updatedAt: new Date(),
    }).onConflictDoUpdate({
      target: articles.id,
      set: {
        title: article.title,
        slug: article.slug,
        summary: article.summary,
        content: article.content,
        category: article.category,
        author: article.author,
        authorRole: article.authorRole || null,
        authorAvatar: article.authorAvatar || null,
        date: article.date,
        coverImage: article.coverImage,
        tags: article.tags || [],
        views: article.views || 0,
        isPublished: article.isPublished,
        isFeatured: article.isFeatured || false,
        readTimeMinutes: article.readTimeMinutes || 5,
        status: article.status || 'published',
        updatedAt: new Date(),
      }
    }).returning();
  } catch (error) {
    console.error('upsertSqlArticle error:', error);
    throw new Error('Failed to save article to SQL database.', { cause: error });
  }
}

export async function deleteSqlArticle(id: string) {
  try {
    await db.delete(articles).where(eq(articles.id, id));
  } catch (error) {
    console.error('deleteSqlArticle error:', error);
    throw new Error('Failed to delete article from SQL database.', { cause: error });
  }
}

// Org Members Query Layer
export async function getSqlOrgMembers(): Promise<OrgMember[]> {
  try {
    const rows = await db.select().from(orgMembers).orderBy(orgMembers.order);
    return rows.map(r => ({
      id: r.id,
      order: r.order,
      name: r.name,
      nameEn: r.nameEn,
      role: r.role,
      roleTh: r.roleTh,
      department: (r.department as any) || 'executive',
      departmentLabel: r.departmentLabel,
      reportsTo: r.reportsTo,
      reportsToLabel: r.reportsToLabel,
      degree: r.degree,
      avatar: r.avatar,
      expYears: r.expYears || undefined,
      isDisplayed: r.isDisplayed,
      badge: r.badge || undefined,
      bio: r.bio || undefined,
      initials: r.initials || undefined,
      email: r.email || undefined,
    }));
  } catch (error) {
    console.error('getSqlOrgMembers error:', error);
    throw new Error('Database query failed for org members.', { cause: error });
  }
}

export async function upsertSqlOrgMember(m: OrgMember) {
  try {
    return await db.insert(orgMembers).values({
      id: m.id,
      order: m.order,
      name: m.name,
      nameEn: m.nameEn,
      role: m.role,
      roleTh: m.roleTh,
      department: m.department,
      departmentLabel: m.departmentLabel,
      reportsTo: m.reportsTo,
      reportsToLabel: m.reportsToLabel,
      degree: m.degree,
      avatar: m.avatar,
      expYears: m.expYears || 0,
      isDisplayed: m.isDisplayed,
      badge: m.badge || null,
      bio: m.bio || null,
      initials: m.initials || null,
      email: m.email || null,
      updatedAt: new Date(),
    }).onConflictDoUpdate({
      target: orgMembers.id,
      set: {
        order: m.order,
        name: m.name,
        nameEn: m.nameEn,
        role: m.role,
        roleTh: m.roleTh,
        department: m.department,
        departmentLabel: m.departmentLabel,
        reportsTo: m.reportsTo,
        reportsToLabel: m.reportsToLabel,
        degree: m.degree,
        avatar: m.avatar,
        expYears: m.expYears || 0,
        isDisplayed: m.isDisplayed,
        badge: m.badge || null,
        bio: m.bio || null,
        initials: m.initials || null,
        email: m.email || null,
        updatedAt: new Date(),
      }
    }).returning();
  } catch (error) {
    console.error('upsertSqlOrgMember error:', error);
    throw new Error('Failed to save organization member to SQL database.', { cause: error });
  }
}

export async function deleteSqlOrgMember(id: string) {
  try {
    await db.delete(orgMembers).where(eq(orgMembers.id, id));
  } catch (error) {
    console.error('deleteSqlOrgMember error:', error);
    throw new Error('Failed to delete organization member from SQL database.', { cause: error });
  }
}

// Media Assets Query Layer
export async function getSqlMediaAssets(): Promise<MediaAsset[]> {
  try {
    const rows = await db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt));
    return rows.map(r => ({
      id: r.id,
      filename: r.filename,
      title: r.title,
      dimensions: r.dimensions,
      sizeStr: r.sizeStr,
      category: (r.category as any) || 'article',
      categoryLabel: r.categoryLabel,
      url: r.url,
      usageLabel: r.usageLabel,
      uploadDate: r.uploadDate,
    }));
  } catch (error) {
    console.error('getSqlMediaAssets error:', error);
    throw new Error('Database query failed for media assets.', { cause: error });
  }
}

export async function upsertSqlMediaAsset(item: MediaAsset) {
  try {
    return await db.insert(mediaAssets).values({
      id: item.id,
      filename: item.filename,
      title: item.title,
      dimensions: item.dimensions,
      sizeStr: item.sizeStr,
      category: item.category,
      categoryLabel: item.categoryLabel,
      url: item.url,
      usageLabel: item.usageLabel,
      uploadDate: item.uploadDate,
    }).onConflictDoUpdate({
      target: mediaAssets.id,
      set: {
        filename: item.filename,
        title: item.title,
        dimensions: item.dimensions,
        sizeStr: item.sizeStr,
        category: item.category,
        categoryLabel: item.categoryLabel,
        url: item.url,
        usageLabel: item.usageLabel,
      }
    }).returning();
  } catch (error) {
    console.error('upsertSqlMediaAsset error:', error);
    throw new Error('Failed to save media asset to SQL database.', { cause: error });
  }
}

export async function deleteSqlMediaAsset(id: string) {
  try {
    await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
  } catch (error) {
    console.error('deleteSqlMediaAsset error:', error);
    throw new Error('Failed to delete media asset from SQL database.', { cause: error });
  }
}
