import { businessInfo } from '@/lib/content/business';

export interface WhatsAppMessageParams {
  category?: 'kulkas' | 'mesin-cuci';
  brand?: string;
  issue?: string;
  region?: string;
  customText?: string;
}

export function generateWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const phone = businessInfo.whatsappNumber;

  if (params.customText) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(params.customText)}`;
  }

  const baseIssue =
    params.issue ||
    (params.category
      ? `Service ${params.category === 'kulkas' ? 'Kulkas' : 'Mesin Cuci'}`
      : '');

  let issueLine = baseIssue;
  if (params.brand) {
    const brandLower = params.brand.toLowerCase();
    if (!baseIssue) {
      issueLine = `Service Kulkas / Mesin Cuci ${params.brand}`;
    } else if (!baseIssue.toLowerCase().includes(brandLower)) {
      issueLine = `${baseIssue} (${params.brand})`;
    }
  }

  const parts: string[] = [
    `Halo ${businessInfo.name},`,
    '',
    'Silahkan kirim alamat lengkap disini:',
    'Nama: ',
    `Alamat: ${params.region || ''}`,
    `Keluhan: ${issueLine}`,
  ];

  const message = parts.join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
