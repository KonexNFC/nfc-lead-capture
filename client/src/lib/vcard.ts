import { generateVCard, type VCardData } from "@shared/vcard";

export type { VCardData };

const PHOTO_SIZE = 400;
const PHOTO_WAIT_MS = 2500;
const photoCache = new Map<string, Promise<string | null>>();

/** Fetches the photo as a small square JPEG. Phones ignore photo links, so it goes inside the contact file. */
async function loadPhotoBase64(photoUrl: string): Promise<string | null> {
  try {
    const src = photoUrl.startsWith('http') || photoUrl.startsWith('/objects/') ? photoUrl : `/objects/${photoUrl}`;
    const res = await fetch(src);
    if (!res.ok) return null;
    const objectUrl = URL.createObjectURL(await res.blob());
    try {
      const img = new Image();
      img.src = objectUrl;
      await img.decode();
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      if (!side) return null;
      const size = Math.min(side, PHOTO_SIZE);
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
      return canvas.toDataURL('image/jpeg', 0.85).split(',')[1] || null;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return null;
  }
}

export function preloadVCardPhoto(photoUrl: string | null | undefined): Promise<string | null> {
  if (!photoUrl) return Promise.resolve(null);
  let pending = photoCache.get(photoUrl);
  if (!pending) {
    pending = loadPhotoBase64(photoUrl);
    photoCache.set(photoUrl, pending);
    // Don't remember a failure: the next tap should try again.
    void pending.then((photo) => { if (!photo) photoCache.delete(photoUrl); });
  }
  return pending;
}

/** Saves the contact, with the photo if it loads in time. A slow or missing photo never blocks saving. */
export async function downloadVCard(data: VCardData): Promise<void> {
  const photo = await Promise.race([
    preloadVCardPhoto(data.photoUrl),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), PHOTO_WAIT_MS)),
  ]);
  const vcfContent = generateVCard(data, photo);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.name.replace(/\s+/g, '_')}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}
