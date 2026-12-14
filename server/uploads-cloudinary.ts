import express, { type Express } from "express";
import crypto from "crypto";
import {
  findDeliveryUrl,
  getCloudinaryConfig,
  isValidUploadId,
  uploadToCloudinary,
} from "./cloudinary";

/**
 * Cloudinary-backed replacement for the Replit object storage routes.
 *
 * Same API as before, so the client needs no changes:
 *   POST /api/uploads/request-url  -> { uploadURL, objectPath, metadata }
 *   PUT  <uploadURL>                -> file body, stored on Cloudinary
 *   GET  /objects/uploads/:id       -> 302 redirect to the Cloudinary file
 *
 * objectPath stays `/objects/uploads/<id>`, so URLs already saved in the
 * database (and new ones) keep working without rewriting any data.
 */

const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // client limits are 10MB; leave headroom
const UPLOAD_URL_TTL_SEC = 15 * 60;
const CACHE_MAX = 5000;

// uploadId -> Cloudinary delivery URL (avoids probing on every request)
const urlCache = new Map<string, string>();
function remember(id: string, url: string) {
  if (urlCache.size >= CACHE_MAX) {
    const oldest = urlCache.keys().next().value;
    if (oldest !== undefined) urlCache.delete(oldest);
  }
  urlCache.set(id, url);
}

function tokenFor(id: string, expires: number, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(`${id}.${expires}`)
    .digest("base64url");
}

function tokenValid(id: string, expires: number, token: string, secret: string): boolean {
  if (!Number.isFinite(expires) || expires < Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(tokenFor(id, expires, secret));
  const given = Buffer.from(token);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

export function registerCloudinaryUploadRoutes(app: Express): void {
  const cfg = getCloudinaryConfig();
  if (!cfg) throw new Error("registerCloudinaryUploadRoutes called without CLOUDINARY_URL");
  const signingSecret = cfg.apiSecret;

  app.post("/api/uploads/request-url", (req, res) => {
    const { name, size, contentType } = req.body ?? {};
    if (!name) {
      return res.status(400).json({ error: "Missing required field: name" });
    }
    if (typeof size === "number" && size > MAX_UPLOAD_BYTES) {
      return res.status(413).json({ error: "File is too large" });
    }

    const id = crypto.randomUUID();
    const expires = Math.floor(Date.now() / 1000) + UPLOAD_URL_TTL_SEC;
    const token = tokenFor(id, expires, signingSecret);
    const origin = `${req.protocol}://${req.get("host")}`;

    res.json({
      uploadURL: `${origin}/api/uploads/put/${id}?expires=${expires}&token=${token}`,
      objectPath: `/objects/uploads/${id}`,
      metadata: { name, size, contentType },
    });
  });

  app.put(
    "/api/uploads/put/:id",
    express.raw({ type: () => true, limit: MAX_UPLOAD_BYTES }),
    async (req, res) => {
      const { id } = req.params;
      const expires = Number(req.query.expires);
      const token = String(req.query.token ?? "");

      if (!isValidUploadId(id) || !tokenValid(id, expires, token, signingSecret)) {
        return res.status(403).json({ error: "Upload link is invalid or has expired" });
      }
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        return res.status(400).json({ error: "Empty upload" });
      }

      try {
        const result = await uploadToCloudinary(
          id,
          req.body,
          req.get("content-type") || "application/octet-stream",
        );
        remember(id, result.secureUrl);
        res.status(200).json({ ok: true });
      } catch (error) {
        console.error("Cloudinary upload error:", error);
        res.status(502).json({ error: "Failed to store file" });
      }
    },
  );

  app.get("/objects/uploads/:id", async (req, res) => {
    const { id } = req.params;
    if (!isValidUploadId(id)) {
      return res.status(404).json({ error: "Object not found" });
    }
    try {
      let url = urlCache.get(id);
      if (!url) {
        url = (await findDeliveryUrl(id)) ?? undefined;
        if (url) remember(id, url);
      }
      if (!url) return res.status(404).json({ error: "Object not found" });
      res.set("Cache-Control", "public, max-age=86400");
      return res.redirect(302, url);
    } catch (error) {
      console.error("Error resolving uploaded object:", error);
      return res.status(500).json({ error: "Failed to serve object" });
    }
  });
}
