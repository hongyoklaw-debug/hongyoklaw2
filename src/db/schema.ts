import { pgTable, text, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";

// Users table (maps Firebase Auth UID)
export const users = pgTable("users", {
  uid: text("uid").primaryKey(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  role: text("role").default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Inquiries table
export const inquiries = pgTable("inquiries", {
  id: text("id").primaryKey(),
  clientName: text("client_name").notNull(),
  company: text("company"),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  category: text("category").notNull(),
  urgency: text("urgency").default("normal").notNull(),
  urgencyLabel: text("urgency_label").default("ปกติ").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  receivedAt: text("received_at").notNull(),
  receivedTime: text("received_time").notNull(),
  unread: boolean("unread").default(true).notNull(),
  status: text("status").default("pending").notNull(),
  statusLabel: text("status_label").default("รอดำเนินการ").notNull(),
  assignedLawyer: text("assigned_lawyer").default("ทนายความเวร").notNull(),
  urgencyIndex: integer("urgency_index").default(2).notNull(),
  attachments: jsonb("attachments").default([]),
  internalNotes: jsonb("internal_notes").default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Articles table
export const articles = pgTable("articles", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  author: text("author").notNull(),
  authorRole: text("author_role"),
  authorAvatar: text("author_avatar"),
  date: text("date").notNull(),
  coverImage: text("cover_image").notNull(),
  tags: jsonb("tags").default([]),
  views: integer("views").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  isFeatured: boolean("is_featured").default(false),
  readTimeMinutes: integer("read_time_minutes").default(5).notNull(),
  status: text("status").default("published"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Org Members table
export const orgMembers = pgTable("org_members", {
  id: text("id").primaryKey(),
  order: integer("sort_order").default(0).notNull(),
  name: text("name").notNull(),
  nameEn: text("name_en").notNull(),
  role: text("role").notNull(),
  roleTh: text("role_th").notNull(),
  department: text("department").notNull(),
  departmentLabel: text("department_label").notNull(),
  reportsTo: text("reports_to").notNull(),
  reportsToLabel: text("reports_to_label").notNull(),
  degree: text("degree").notNull(),
  avatar: text("avatar").notNull(),
  expYears: integer("exp_years").default(0),
  isDisplayed: boolean("is_displayed").default(true).notNull(),
  badge: text("badge"),
  bio: text("bio"),
  initials: text("initials"),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Media Assets table
export const mediaAssets = pgTable("media_assets", {
  id: text("id").primaryKey(),
  filename: text("filename").notNull(),
  title: text("title").notNull(),
  dimensions: text("dimensions").notNull(),
  sizeStr: text("size_str").notNull(),
  category: text("category").notNull(),
  categoryLabel: text("category_label").notNull(),
  url: text("url").notNull(),
  usageLabel: text("usage_label").notNull(),
  uploadDate: text("upload_date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
