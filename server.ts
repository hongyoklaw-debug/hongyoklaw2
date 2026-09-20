import express from "express";
import path from "path";
import dotenv from "dotenv";
import { Resend } from "resend";
import { createServer as createViteServer } from "vite";
import {
  getSqlInquiries,
  upsertSqlInquiry,
  getSqlArticles,
  upsertSqlArticle,
  deleteSqlArticle,
  getSqlOrgMembers,
  upsertSqlOrgMember,
  deleteSqlOrgMember,
  getSqlMediaAssets,
  upsertSqlMediaAsset,
  deleteSqlMediaAsset,
} from "./src/db/queries.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Initialize Resend lazily
function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

// ==================== CLOUD SQL REST API ROUTES ====================

// Cloud SQL Health check
app.get("/api/sql/status", async (req, res) => {
  try {
    const isConfigured = Boolean(process.env.SQL_HOST && process.env.SQL_DB_NAME);
    res.json({
      status: "ok",
      isConfigured,
      database: process.env.SQL_DB_NAME || "default",
      region: "asia-southeast1",
      provider: "Cloud SQL (PostgreSQL)",
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "SQL connection error" });
  }
});

// Inquiries API
app.get("/api/sql/inquiries", async (req, res) => {
  try {
    const data = await getSqlInquiries();
    res.json(data);
  } catch (error: any) {
    console.error("Failed to fetch inquiries from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to fetch inquiries" });
  }
});

app.post("/api/sql/inquiries", async (req, res) => {
  try {
    const saved = await upsertSqlInquiry(req.body);
    res.json({ success: true, item: saved });
  } catch (error: any) {
    console.error("Failed to upsert inquiry to SQL:", error);
    res.status(500).json({ error: error.message || "Failed to save inquiry" });
  }
});

// Articles API
app.get("/api/sql/articles", async (req, res) => {
  try {
    const data = await getSqlArticles();
    res.json(data);
  } catch (error: any) {
    console.error("Failed to fetch articles from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to fetch articles" });
  }
});

app.post("/api/sql/articles", async (req, res) => {
  try {
    const saved = await upsertSqlArticle(req.body);
    res.json({ success: true, item: saved });
  } catch (error: any) {
    console.error("Failed to save article to SQL:", error);
    res.status(500).json({ error: error.message || "Failed to save article" });
  }
});

app.delete("/api/sql/articles/:id", async (req, res) => {
  try {
    await deleteSqlArticle(req.params.id);
    res.json({ success: true });
  } catch (error: any) {
    console.error("Failed to delete article from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to delete article" });
  }
});

// Org Members API
app.get("/api/sql/org-members", async (req, res) => {
  try {
    const data = await getSqlOrgMembers();
    res.json(data);
  } catch (error: any) {
    console.error("Failed to fetch org members from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to fetch org members" });
  }
});

app.post("/api/sql/org-members", async (req, res) => {
  try {
    const saved = await upsertSqlOrgMember(req.body);
    res.json({ success: true, item: saved });
  } catch (error: any) {
    console.error("Failed to save org member to SQL:", error);
    res.status(500).json({ error: error.message || "Failed to save org member" });
  }
});

app.delete("/api/sql/org-members/:id", async (req, res) => {
  try {
    await deleteSqlOrgMember(req.params.id);
    res.json({ success: true });
  } catch (error: any) {
    console.error("Failed to delete org member from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to delete org member" });
  }
});

// Media Assets API
app.get("/api/sql/media-assets", async (req, res) => {
  try {
    const data = await getSqlMediaAssets();
    res.json(data);
  } catch (error: any) {
    console.error("Failed to fetch media assets from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to fetch media assets" });
  }
});

app.post("/api/sql/media-assets", async (req, res) => {
  try {
    const saved = await upsertSqlMediaAsset(req.body);
    res.json({ success: true, item: saved });
  } catch (error: any) {
    console.error("Failed to save media asset to SQL:", error);
    res.status(500).json({ error: error.message || "Failed to save media asset" });
  }
});

app.delete("/api/sql/media-assets/:id", async (req, res) => {
  try {
    await deleteSqlMediaAsset(req.params.id);
    res.json({ success: true });
  } catch (error: any) {
    console.error("Failed to delete media asset from SQL:", error);
    res.status(500).json({ error: error.message || "Failed to delete media asset" });
  }
});

// ==================== NOTIFICATIONS & HEALTH ====================

// Health check & email configuration status
app.get("/api/email-status", (req, res) => {
  const isConfigured = Boolean(process.env.RESEND_API_KEY);
  const targetEmail = process.env.NOTIFICATION_EMAIL || "hongyoklaw@gmail.com";
  res.json({
    status: "ok",
    isConfigured,
    targetEmail,
    provider: "Resend",
    message: isConfigured
      ? `ระบบพร้อมส่งแจ้งเตือนไปยัง ${targetEmail}`
      : "ยังไม่ได้ระบุ RESEND_API_KEY ในการตั้งค่า Environment Variables"
  });
});

// Endpoint to send email notification on new inquiry
app.post("/api/send-inquiry-email", async (req, res) => {
  const { clientName, company, phone, email, category, message, inquiryId } = req.body;

  const targetEmail = process.env.NOTIFICATION_EMAIL || "hongyoklaw@gmail.com";
  const fromEmail = process.env.RESEND_FROM_EMAIL || "HONGYOK LAW <onboarding@resend.dev>";
  const resend = getResendClient();

  // If no API key is provided, log gracefully without throwing an unhandled error
  if (!resend) {
    console.log("[Resend] RESEND_API_KEY is not configured yet. Skipping email dispatch.");
    console.log(`[Inquiry Log] From: ${clientName} (${phone}, ${email}) | Subject: ${category} | Message: ${message}`);
    return res.json({
      success: true,
      sent: false,
      message: "RESEND_API_KEY ยังไม่ได้ตั้งค่า ข้อมูลถูกบันทึกลงฐานข้อมูลและแสดงในกล่องข้อความเรียบร้อยแล้ว"
    });
  }

  try {
    const formattedDate = new Date().toLocaleString("th-TH", {
      timeZone: "Asia/Bangkok",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #faf8f2; padding: 30px; color: #1b1c19;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e7e4dc; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <!-- Header Banner -->
          <div style="background-color: #0b4f52; padding: 24px; text-align: center; border-bottom: 3px solid #b58428;">
            <h1 style="color: #ffffff; font-size: 20px; margin: 0; font-weight: 700; letter-spacing: 0.5px;">HONGYOK LAW CO., LTD.</h1>
            <p style="color: #efbf6a; font-size: 13px; margin: 6px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">แจ้งเตือนคำขอรับคำปรึกษาข้อกฎหมายใหม่</p>
          </div>

          <!-- Body Content -->
          <div style="padding: 24px 28px;">
            <div style="background-color: #f6f3eb; border-left: 4px solid #b58428; padding: 12px 16px; border-radius: 4px; margin-bottom: 24px;">
              <span style="font-size: 12px; color: #717973; font-weight: 600;">รหัสคำขอ: ${inquiryId || "ใหม่"}</span>
              <span style="float: right; font-size: 12px; color: #0b4f52; font-weight: 600;">${formattedDate} น.</span>
            </div>

            <h2 style="font-size: 17px; color: #0b4f52; margin: 0 0 16px 0; border-bottom: 1px solid #f0eee8; padding-bottom: 8px;">
              รายละเอียดผู้ติดต่อ
            </h2>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #717973; width: 140px; font-weight: 600;">ชื่อ-นามสกุล:</td>
                <td style="padding: 8px 0; color: #1b1c19; font-weight: 700;">${clientName || "-"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #717973; font-weight: 600;">หน่วยงาน / บริษัท:</td>
                <td style="padding: 8px 0; color: #1b1c19;">${company || "บุคคลธรรมดา"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #717973; font-weight: 600;">เบอร์โทรศัพท์:</td>
                <td style="padding: 8px 0;">
                  <a href="tel:${phone}" style="color: #0b4f52; text-decoration: none; font-weight: 700; background-color: #eaf3f1; padding: 4px 10px; border-radius: 4px; display: inline-block;">
                    📞 ${phone || "-"}
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #717973; font-weight: 600;">อีเมล:</td>
                <td style="padding: 8px 0;">
                  <a href="mailto:${email}" style="color: #b58428; text-decoration: none;">
                    ${email || "ไม่ได้ระบุ"}
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #717973; font-weight: 600;">สายงาน / ประเด็น:</td>
                <td style="padding: 8px 0; color: #0b4f52; font-weight: 600;">${category || "คำขอปรึกษาทั่วไป"}</td>
              </tr>
            </table>

            <h2 style="font-size: 16px; color: #0b4f52; margin: 20px 0 10px 0; border-bottom: 1px solid #f0eee8; padding-bottom: 8px;">
              ข้อความ / สรุปประเด็นข้อกฎหมาย
            </h2>

            <div style="background-color: #faf8f2; border: 1px solid #e7e4dc; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.6; color: #2d332f; white-space: pre-wrap;">
${message || "ไม่มีข้อความเพิ่มเติม"}
            </div>

            <div style="margin-top: 28px; text-align: center;">
              <p style="font-size: 12px; color: #717973; margin-bottom: 10px;">
                ระบบได้บันทึกข้อมูลลงฐานข้อมูลเว็บไซต์ของสำนักงานและปักหมุดในกล่องข้อความแล้ว
              </p>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f6f3eb; padding: 16px; text-align: center; border-top: 1px solid #e7e4dc; font-size: 11px; color: #717973;">
            <p style="margin: 0;">บริษัท สำนักกฎหมายหงษ์หยก จำกัด (HONGYOK LAW CO., LTD.)</p>
            <p style="margin: 4px 0 0 0;">โทร: 076-211-177 | อีเมล: hongyoklaw@gmail.com</p>
          </div>
        </div>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [targetEmail],
      replyTo: email ? email : undefined,
      subject: `[คำขอคำปรึกษาใหม่] ${category || "คดีทั่วไป"} - คุณ${clientName}`,
      html: htmlContent
    });

    if (error) {
      console.error("[Resend] Send error:", error);
      return res.status(500).json({ success: false, error: error.message });
    }

    console.log(`[Resend] Successfully sent notification to ${targetEmail}, ID: ${data?.id}`);
    return res.json({ success: true, sent: true, emailId: data?.id });
  } catch (err: any) {
    console.error("[Resend] Unexpected exception:", err);
    return res.status(500).json({ success: false, error: err.message || "Failed to send email" });
  }
});

// ==================== VITE MIDDLEWARE / SPA SERVING ====================
async function startServer() {
  // Serve static files from public directory
  app.use(express.static(path.join(process.cwd(), "public")));

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
