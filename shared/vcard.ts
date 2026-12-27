/** Contact file (vCard) building, shared by "Save Contact" in the browser and the thank-you email. */

export interface VCardData {
  name: string;
  title?: string;
  company?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  photoUrl?: string;
  linkedin?: string;
  note?: string;
  profileUrl?: string;
}

function withHttp(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/** Long photo lines must be split, each continuation starting with a space. */
function foldLine(line: string): string {
  if (!line.startsWith('PHOTO')) return line;
  const parts = [line.slice(0, 74)];
  for (let i = 74; i < line.length; i += 73) parts.push(line.slice(i, i + 73));
  return parts.join('\r\n ');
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

  if (data.title) lines.push(`TITLE:${escapeVCardValue(data.title)}`);
  if (data.company) lines.push(`ORG:${escapeVCardValue(data.company)}`);
  if (data.phone) lines.push(`TEL;TYPE=CELL:${escapeVCardValue(data.phone)}`);
  if (data.whatsapp && data.whatsapp !== data.phone) {
    lines.push(`TEL;TYPE=CELL;X-WHATSAPP:${escapeVCardValue(data.whatsapp)}`);
  }
  if (data.email) lines.push(`EMAIL:${escapeVCardValue(data.email)}`);
  if (data.website) lines.push(`URL:${escapeVCardValue(withHttp(data.website))}`);
  if (data.linkedin) lines.push(`URL;TYPE=LinkedIn:${escapeVCardValue(data.linkedin)}`);
  if (data.profileUrl) lines.push(`URL;TYPE=Profile:${escapeVCardValue(data.profileUrl)}`);
  if (data.note) lines.push(`NOTE:${escapeVCardValue(data.note)}`);
  if (photoBase64) lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${photoBase64}`);

  lines.push('END:VCARD');
  return lines.map(foldLine).join('\r\n');
}
