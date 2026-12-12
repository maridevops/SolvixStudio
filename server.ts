import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import {
  buildCommercialLeadRecord,
  MAX_IMAGE_BYTES,
  validateInquiryPayload,
  type CommercialLeadRecord,
  type InquiryFormPayload,
} from './src/lib/inquiryValidation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' || Boolean(process.env.K_SERVICE);

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const LEADS_FILE = path.resolve(DATA_DIR, 'leads.ndjson');

// Lightweight per-IP rate limiter for /api/inquiries (15 requests per 15 minutes)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

/**
 * Validates outbound webhook URLs against SSRF (HTTPS only, blocks loopback & private ranges).
 */
function isSafeExternalHttpsUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Verifies decoded image binary magic bytes match the declared MIME type.
 */
function verifyImageMagicBytes(buffer: Buffer, mimeType: string): string | null {
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) return null;
  if (
    mimeType === 'image/jpeg' &&
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return '.jpg';
  }
  if (
    mimeType === 'image/png' &&
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return '.png';
  }
  if (
    mimeType === 'image/webp' &&
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return '.webp';
  }
  return null;
}

async function persistLeadRecord(
  record: CommercialLeadRecord,
  imageBuffer: Buffer | null,
  imageExt: string | null
): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  if (imageBuffer && imageExt) {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const safeFileName = `${record.id}${imageExt}`;
    const targetPath = path.resolve(UPLOADS_DIR, safeFileName);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      throw new Error('Invalid upload target path');
    }
    await fs.writeFile(targetPath, imageBuffer);
  }
  await fs.appendFile(LEADS_FILE, `${JSON.stringify(record)}\n`, 'utf8');
}

async function dispatchExternalAutomations(record: CommercialLeadRecord): Promise<void> {
  const tasks: Promise<unknown>[] = [];

  // 1. Generic Automation / AI CRM Webhook (Make, Zapier, n8n, custom AI agent)
  const webhookUrl = isSafeExternalHttpsUrl(process.env.AUTOMATION_WEBHOOK_URL);
  if (webhookUrl) {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (process.env.AUTOMATION_WEBHOOK_SECRET) {
      headers['X-Solvix-Webhook-Secret'] = process.env.AUTOMATION_WEBHOOK_SECRET;
    }
    tasks.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({ event: 'solvix.lead.created', lead: record }),
        signal: AbortSignal.timeout(8000),
      }).catch((err) => {
        console.error('[Solvix] Automation webhook delivery failed:', err.message);
      })
    );
  }

  // 2. Google Sheets + Gmail via Apps Script Web App URL
  const sheetsUrl = isSafeExternalHttpsUrl(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
  if (sheetsUrl) {
    tasks.push(
      fetch(sheetsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      }).catch((err) => {
        console.error('[Solvix] Google Sheets webhook delivery failed:', err.message);
      })
    );
  }

  // 3. Direct transactional email via Resend (optional)
  if (process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFICATION_EMAIL) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Solvix Studio <onboarding@resend.dev>';
    const textBody = [
      `New Solvix Studio Inquiry (${record.id})`,
      `Date: ${record.date}`,
      `Name: ${record.fullName}`,
      `Business: ${record.businessName}`,
      `Email: ${record.email}`,
      `Country: ${record.country}`,
      `Industry: ${record.industry}`,
      `Website / Instagram: ${record.websiteOrInstagram || 'Not provided'}`,
      `Service: ${record.serviceOfInterest}`,
      `Free Sample Requested: ${record.requestFreeSample ? 'Yes' : 'No'}`,
      `Budget: ${record.estimatedBudget}`,
      `Deadline: ${record.preferredDeadline}`,
      `Lead Source: ${record.leadSource}`,
      `Status: ${record.commercialStatus}`,
      `Next Action: ${record.nextAction}`,
      '',
      'Project Description:',
      record.projectDescription,
    ].join('\n');

    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [process.env.CONTACT_NOTIFICATION_EMAIL],
          reply_to: record.email,
          subject: `[Solvix Lead] ${record.businessName} — ${record.serviceOfInterest}`,
          text: textBody,
        }),
        signal: AbortSignal.timeout(8000),
      }).catch((err) => {
        console.error('[Solvix] Email delivery failed:', err.message);
      })
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto']?.toString().split(',')[0] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host']?.toString().split(',')[0] || req.get('host') || 'solvixstudio.com';
  return `${proto}://${host}`.replace(/\/+$/, '');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Allow up to 8 MB JSON payload to safely accommodate a single base64-encoded <=5 MB sample image
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  // SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // SEO: sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const lastMod = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Real Inquiry & Commercial Automation Intake Route
  app.post('/api/inquiries', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many requests in a short period. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as InquiryFormPayload | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid request payload.' });
      return;
    }

    const errors = validateInquiryPayload(body);
    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields before submitting.',
        errors,
      });
      return;
    }

    let decodedBuffer: Buffer | null = null;
    let verifiedExt: string | null = null;

    if (body.sampleAttachment) {
      try {
        decodedBuffer = Buffer.from(body.sampleAttachment.base64Data, 'base64');
      } catch {
        res.status(400).json({
          ok: false,
          message: 'Could not process the uploaded image.',
          errors: { sampleAttachment: 'Uploaded image encoding is invalid.' },
        });
        return;
      }

      verifiedExt = verifyImageMagicBytes(decodedBuffer, body.sampleAttachment.mimeType);
      if (!verifiedExt) {
        res.status(400).json({
          ok: false,
          message: 'Please upload a valid JPG, PNG, or WebP image under 5 MB.',
          errors: { sampleAttachment: 'File content does not match a valid JPG, PNG, or WebP image.' },
        });
        return;
      }
    }

    const leadId = `SLV-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const leadRecord = buildCommercialLeadRecord(body, leadId);

    try {
      await persistLeadRecord(leadRecord, decodedBuffer, verifiedExt);
      // Forward to configured external automation integrations (Sheets / Gmail / Webhook / Resend)
      await dispatchExternalAutomations(leadRecord);

      res.status(201).json({
        ok: true,
        leadId,
        message:
          "Thank you for reaching out! We've received your request and will get back to you shortly.",
      });
    } catch (err) {
      console.error('[Solvix] Failed to process inquiry:', err);
      res.status(500).json({
        ok: false,
        message: 'An unexpected error occurred while saving your request. Please try again shortly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Solvix Studio] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
