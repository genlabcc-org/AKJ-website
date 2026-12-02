const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  '';

const ADMISSION_EMAIL_URL = (
  import.meta.env.VITE_ADMISSION_EMAIL_URL ||
  (supabaseUrl ? `${supabaseUrl}/functions/v1/send-admission-email` : '')
).replace(/\/+$/, '');

async function postEmailEndpoint(url, headers, record) {
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(record),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.sent) {
    return {
      sent: false,
      status: response.status,
      error: data?.error || `Email dispatch failed with status ${response.status}`,
    };
  }

  return {
    sent: true,
    messageId: data.messageId || null,
    to: data.to || null,
  };
}

/**
 * Sends submitted admission enquiry details to the school's admissions email.
 * In local Vite dev (`npm run dev`), routes through same-origin `/api/send-admission-email`
 * so BREVO_API_KEY stays server-side with zero CORS issues. In production builds,
 * invokes the Supabase Edge Function (`send-admission-email`).
 */
export async function sendAdmissionEmailNotification(record) {
  try {
    if (import.meta.env.DEV) {
      return await postEmailEndpoint(
        '/api/send-admission-email',
        { 'Content-Type': 'application/json' },
        record
      );
    }

    if (!ADMISSION_EMAIL_URL) {
      return { sent: false, error: 'Admission email endpoint URL is not configured.' };
    }

    const headers = {
      'Content-Type': 'application/json',
    };
    if (supabaseKey) {
      headers.apikey = supabaseKey;
    }

    return await postEmailEndpoint(ADMISSION_EMAIL_URL, headers, record);
  } catch (err) {
    return {
      sent: false,
      error: err?.message || 'Network error while dispatching admission email.',
    };
  }
}
