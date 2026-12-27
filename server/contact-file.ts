import type { Profile } from "@shared/schema";
import { generateVCard } from "@shared/vcard";
import { findDeliveryUrl, isCloudinaryEnabled } from "./cloudinary";

const MAX_PHOTO_BYTES = 500 * 1024;

/**
 * The profile photo as a small JPEG, or null. Only photos uploaded to KONEX are
 * fetched, never other web addresses, so a profile can't make the server load
 * arbitrary pages.
 */
async function loadProfilePhoto(photoUrl: string | null): Promise<string | null> {
  const id = photoUrl?.match(/^(?:\/objects\/)?uploads\/([^/?#]+)$/)?.[1];
  if (!id || !isCloudinaryEnabled()) return null;
  try {
    const url = await findDeliveryUrl(id);
    if (!url || !url.includes("/image/upload/")) return null;
    const res = await fetch(url.replace("/image/upload/", "/image/upload/c_fill,w_400,h_400,q_80,f_jpg/"), {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = Buffer.from(await res.arrayBuffer());
    return data.length > 0 && data.length <= MAX_PHOTO_BYTES ? data.toString("base64") : null;
  } catch {
    return null;
  }
}

export async function buildProfileContactFile(profile: Profile, appBase: string): Promise<string> {
  const links = (profile.links as Record<string, string | undefined>) || {};
  return generateVCard(
    {
      name: profile.name || "",
      title: profile.title || undefined,
      company: profile.company || undefined,
      phone: links.phone,
      whatsapp: links.whatsapp,
      email: links.email,
      website: links.website,
      linkedin: links.linkedin,
      note: profile.bio || undefined,
      profileUrl: `${appBase}/u/${profile.slug}`,
    },
    await loadProfilePhoto(profile.photoUrl),
  );
}
