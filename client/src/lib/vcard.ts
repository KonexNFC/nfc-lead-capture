export interface VCardData {
  name: string;
  title?: string;
  company?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  photoUrl?: string;
}

export function generateVCard(data: VCardData, photoBase64?: string | null): string {
  const nameParts = data.name.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(data.name)}`,
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
  ];

  if (data.title) {
    lines.push(`TITLE:${escapeVCardValue(data.title)}`);
  }

  if (data.company) {
    lines.push(`ORG:${escapeVCardValue(data.company)}`);
  }

  if (data.phone) {
    lines.push(`TEL;TYPE=CELL:${escapeVCardValue(data.phone)}`);
  }

  if (data.whatsapp && data.whatsapp !== data.phone) {
    lines.push(`TEL;TYPE=CELL;X-WHATSAPP:${escapeVCardValue(data.whatsapp)}`);
  }

  if (data.email) {
    lines.push(`EMAIL:${escapeVCardValue(data.email)}`);
  }

  if (data.website) {
    const url = data.website.startsWith('http') ? data.website : `https://${data.website}`;
    lines.push(`URL:${escapeVCardValue(url)}`);
  }

  if (photoBase64) {
    lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${photoBase64}`);
  }

  lines.push('END:VCARD');
  
  return lines.map(foldLine).join('\r\n');
}

function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

/** Long lines must be split, each continuation starting with a space. */
function foldLine(line: string): string {
  if (!line.startsWith('PHOTO')) return line;
  const parts = [line.slice(0, 74)];
  for (let i = 74; i < line.length; i += 73) parts.push(line.slice(i, i + 73));
  return parts.join('\r\n ');
}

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
