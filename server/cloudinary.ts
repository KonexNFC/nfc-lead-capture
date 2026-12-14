import crypto from "crypto";

/**
 * Minimal Cloudinary client (signed REST upload + delivery URLs), no SDK needed.
 *
 * Configured from CLOUDINARY_URL = cloudinary://<api_key>:<api_secret>@<cloud_name>
 * (the "API environment variable" shown in the Cloudinary console).
 *
 * Every uploaded file is stored under a deterministic public_id,
 * `konex/uploads/<id>`, where <id> is the same id the app has always used in
 * `/objects/uploads/<id>`. That keeps every image path already saved in the
 * database valid: the server just redirects it to Cloudinary.
 */

export type CloudinaryConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

export type CloudinaryResourceType = "image" | "video" | "raw";

const PUBLIC_ID_PREFIX = "konex/uploads/";
const DELIVERY_TYPES: CloudinaryResourceType[] = ["image", "video", "raw"];

export function getCloudinaryConfig(): CloudinaryConfig | null {
  // Tolerate the common copy/paste variants: surrounding quotes/spaces and the
  // console's "CLOUDINARY_URL=" prefix pasted into the value a second time.
  const raw = (process.env.CLOUDINARY_URL ?? "")
    .trim()
    .replace(/^CLOUDINARY_URL\s*=\s*/i, "")
    .replace(/^["']|["']$/g, "")
    .trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "cloudinary:") return null;
    const cloudName = url.hostname;
    const apiKey = decodeURIComponent(url.username);
    const apiSecret = decodeURIComponent(url.password);
    if (!cloudName || !apiKey || !apiSecret) return null;
    return { cloudName, apiKey, apiSecret };
  } catch {
    return null;
  }
}

export function isCloudinaryEnabled(): boolean {
  return getCloudinaryConfig() !== null;
}

function requireConfig(): CloudinaryConfig {
  const cfg = getCloudinaryConfig();
  if (!cfg) {
    throw new Error(
      "CLOUDINARY_URL is missing or invalid (expected cloudinary://<key>:<secret>@<cloud>)",
    );
  }
  return cfg;
}

/** Upload ids are UUIDs; refuse anything else so ids can't escape the folder. */
export function isValidUploadId(id: string): boolean {
  return /^[A-Za-z0-9][A-Za-z0-9_-]{7,127}$/.test(id);
}

export function publicIdFor(uploadId: string): string {
  return `${PUBLIC_ID_PREFIX}${uploadId}`;
}

export function deliveryUrl(
  uploadId: string,
  resourceType: CloudinaryResourceType,
): string {
  const { cloudName } = requireConfig();
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${publicIdFor(uploadId)}`;
}

function sign(params: Record<string, string>, apiSecret: string): string {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return crypto.createHash("sha1").update(toSign + apiSecret).digest("hex");
}

/**
 * Upload a file to Cloudinary as `konex/uploads/<uploadId>`.
 * resource_type "auto" lets Cloudinary store images, videos and other files.
 */
export async function uploadToCloudinary(
  uploadId: string,
  data: Buffer,
  contentType: string,
  opts: { overwrite?: boolean } = {},
): Promise<{ resourceType: CloudinaryResourceType; secureUrl: string; bytes: number }> {
  const { cloudName, apiKey, apiSecret } = requireConfig();
  if (!isValidUploadId(uploadId)) throw new Error("Invalid upload id");

  const params: Record<string, string> = {
    overwrite: opts.overwrite ? "true" : "false",
    public_id: publicIdFor(uploadId),
    timestamp: Math.floor(Date.now() / 1000).toString(),
  };

  const form = new FormData();
  form.append(
    "file",
    new Blob([data], { type: contentType || "application/octet-stream" }),
    uploadId,
  );
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", apiKey);
  form.append("signature", sign(params, apiSecret));

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
    { method: "POST", body: form },
  );
  const body: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `Cloudinary upload failed (${res.status}): ${body?.error?.message ?? "unknown error"}`,
    );
  }
  return {
    resourceType: body.resource_type as CloudinaryResourceType,
    secureUrl: body.secure_url as string,
    bytes: Number(body.bytes) || data.length,
  };
}

/**
 * Find the delivery URL of an existing upload by probing image, video and raw.
 * Returns null when the file is not on Cloudinary.
 */
export async function findDeliveryUrl(uploadId: string): Promise<string | null> {
  if (!isValidUploadId(uploadId)) return null;
  for (const type of DELIVERY_TYPES) {
    const url = deliveryUrl(uploadId, type);
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (res.ok) return url;
    } catch {
      // network hiccup: try the next type
    }
  }
  return null;
}
