import type { BasketballRsvpState, ConsultationFormState } from '../types';

const web3FormsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

export const isEmailNotificationConfigured = Boolean(
  web3FormsAccessKey &&
  !web3FormsAccessKey.includes('your-web3forms') &&
  !web3FormsAccessKey.includes('placeholder')
);

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 8000;

/**
 * Sends a structured JSON notification payload to Web3Forms so Fauzi Bimo
 * receives an immediate email alert in Gmail whenever a form is submitted.
 */
async function sendWeb3FormsEmail(payload: Record<string, string>): Promise<boolean> {
  if (!isEmailNotificationConfigured) {
    return false;
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsAccessKey,
        from_name: 'Portfolio Fauzi Bimo Nugroho',
        ...payload,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn('Web3Forms HTTP error:', response.status);
      return false;
    }

    const result = (await response.json()) as { success?: boolean; message?: string };
    if (!result.success) {
      console.warn('Web3Forms rejected notification:', result.message || 'Unknown error');
      return false;
    }

    return true;
  } catch (err: unknown) {
    console.warn(
      'Web3Forms notification failed cleanly:',
      err instanceof Error ? err.message : 'Network error'
    );
    return false;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

/** Sends a licensing consultation email notification to Fauzi Bimo's inbox. */
export async function notifyConsultationEmail(data: ConsultationFormState): Promise<boolean> {
  const trimmedEmail = data.email?.trim();
  return sendWeb3FormsEmail({
    subject: `[Konsultasi UP PMPTSP] ${data.fullName} — ${data.serviceType}`,
    name: data.fullName,
    ...(trimmedEmail ? { replyto: trimmedEmail } : {}),
    Kategori_Form: 'Konsultasi Perizinan & Investasi UP PMPTSP Kelurahan Bintaro',
    Nama_Pemohon: data.fullName,
    No_WhatsApp: data.phoneNumber,
    Email_Pemohon: trimmedEmail || '-',
    Nama_Usaha: data.businessName || '-',
    Kategori_Layanan: data.serviceType,
    Rencana_Tanggal: data.preferredDate || 'Fleksibel / Terdekat',
    Uraian_Kebutuhan: data.notes || '-',
  });
}

/** Sends a Basket Rabu Bahagia RSVP notification to Fauzi Bimo's inbox. */
export async function notifyBasketballRsvpEmail(data: BasketballRsvpState): Promise<boolean> {
  return sendWeb3FormsEmail({
    subject: `[RSVP Basket Rabu Bahagia] ${data.fullName} (${data.position})`,
    name: data.fullName,
    Kategori_Form: 'RSVP Basket Rabu Bahagia — The Forum Sports Hub Bintaro',
    Nama_Peserta: data.fullName,
    No_WhatsApp: data.whatsappNumber,
    Instagram: data.instagramHandle || '-',
    Jadwal_Sesi: data.sessionDate,
    Posisi_Lapangan: data.position,
    Status_Kehadiran: data.attendanceStatus,
    Catatan: data.notes || '-',
  });
}
