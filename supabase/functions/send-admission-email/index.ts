/**
 * Supabase Edge Function: send-admission-email
 *
 * Sends AKJ International School Admission Enquiry details to the school's
 * admissions inbox via Brevo Transactional Email API (`POST /v3/smtp/email`).
 *
 * Required Supabase Secret:
 *   BREVO_API_KEY       = xkeysib-...
 *
 * Optional Supabase Secrets:
 *   BREVO_TO_EMAIL      = akjinternationalschool@gmail.com
 *   BREVO_SENDER_EMAIL  = akjinternationalschool@gmail.com
 *   BREVO_SENDER_NAME   = AKJ International School Admissions
 */

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';
const DEFAULT_RECIPIENT_EMAIL = 'akjinternationalschool@gmail.com';
const DEFAULT_SENDER_EMAIL = 'akjinternationalschool@gmail.com';
const DEFAULT_SENDER_NAME = 'AKJ International School Admissions';

function corsHeaders(req: Request): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';
  const reqOrigin = req.headers.get('Origin') || '*';
  const origin =
    allowedOrigin === '*'
      ? '*'
      : allowedOrigin
          .split(',')
          .map((s) => s.trim())
          .includes(reqOrigin)
        ? reqOrigin
        : allowedOrigin.split(',')[0].trim();

  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Max-Age': '86400',
  };
}

function jsonResponse(data: unknown, status: number, req: Request): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(req),
    },
  });
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBool(val: unknown): string {
  return val ? 'Yes' : 'No';
}

function formatOptional(val: unknown): string {
  const s = String(val ?? '').trim();
  return s || '—';
}

function buildAdmissionEmailHtml(payload: Record<string, unknown>): string {
  const rows: Array<[string, string]> = [
    ['Student Full Name', formatOptional(payload.student_full_name)],
    ['Date of Birth', formatOptional(payload.date_of_birth)],
    ['Gender', formatOptional(payload.gender)],
    ['Grade Applying For', formatOptional(payload.applied_class)],
    ['Parent / Guardian Name', formatOptional(payload.parent_name)],
    ['Relationship to Student', formatOptional(payload.relationship)],
    ['Phone', formatOptional(payload.phone)],
    ['Email', formatOptional(payload.email)],
    ['Address', formatOptional(payload.address)],
    ['City', formatOptional(payload.city)],
    ['PIN Code', formatOptional(payload.pin_code)],
    ['Previous School', formatOptional(payload.previous_school)],
    ['Class Last Studied', formatOptional(payload.class_last_studied)],
    ['How Did You Hear About AKJ?', formatOptional(payload.hear_about)],
    ['Message', formatOptional(payload.message)],
    ['Information Confirmed True', formatBool(payload.truth_consent)],
    ['Media & Website Consent', formatBool(payload.media_consent)],
  ];

  const rowsHtml = rows
    .map(
      ([label, val], idx) => `
      <tr style="background-color: ${idx % 2 === 0 ? '#ffffff' : '#f8f9fc'};">
        <td style="padding: 10px 14px; font-weight: 600; color: #1E459F; width: 38%; border-bottom: 1px solid #e5e7eb; vertical-align: top; font-size: 13.5px;">
          ${escapeHtml(label)}
        </td>
        <td style="padding: 10px 14px; color: #111827; border-bottom: 1px solid #e5e7eb; vertical-align: top; font-size: 14px; white-space: pre-wrap;">
          ${escapeHtml(val)}
        </td>
      </tr>`
    )
    .join('');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f3f5f9; padding: 28px 16px;">
      <div style="max-width: 660px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb;">
        <div style="background-color: #1E459F; color: #ffffff; padding: 22px 24px;">
          <div style="font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; opacity: 0.85; margin-bottom: 6px;">
            AKJ International School · Admission Enquiry
          </div>
          <h1 style="margin: 0; font-size: 20px; font-weight: 600; line-height: 1.3;">
            New Application: ${escapeHtml(payload.student_full_name)} (${escapeHtml(payload.applied_class)})
          </h1>
        </div>

        <div style="padding: 20px 24px 24px;">
          <p style="margin: 0 0 16px; color: #374151; font-size: 14px; line-height: 1.5;">
            A new admission enquiry has been submitted on the AKJ International School website. Full application details are below:
          </p>

          <table style="width: 100%; border-collapse: collapse; border: 1px solid #e5e7eb; border-radius: 6px;">
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <p style="margin: 18px 0 0; color: #6b7280; font-size: 12px;">
            You can reply directly to this email to respond to ${escapeHtml(payload.parent_name)} (${escapeHtml(payload.email)}).
          </p>
        </div>
      </div>
    </div>
  `;
}

function buildAdmissionEmailText(payload: Record<string, unknown>): string {
  return [
    'AKJ INTERNATIONAL SCHOOL - NEW ADMISSION ENQUIRY',
    '================================================',
    `Student Full Name: ${formatOptional(payload.student_full_name)}`,
    `Date of Birth: ${formatOptional(payload.date_of_birth)}`,
    `Gender: ${formatOptional(payload.gender)}`,
    `Grade Applying For: ${formatOptional(payload.applied_class)}`,
    `Parent / Guardian Name: ${formatOptional(payload.parent_name)}`,
    `Relationship: ${formatOptional(payload.relationship)}`,
    `Phone: ${formatOptional(payload.phone)}`,
    `Email: ${formatOptional(payload.email)}`,
    `Address: ${formatOptional(payload.address)}`,
    `City: ${formatOptional(payload.city)}`,
    `PIN Code: ${formatOptional(payload.pin_code)}`,
    `Previous School: ${formatOptional(payload.previous_school)}`,
    `Class Last Studied: ${formatOptional(payload.class_last_studied)}`,
    `How Did You Hear About AKJ?: ${formatOptional(payload.hear_about)}`,
    `Message: ${formatOptional(payload.message)}`,
    `Information Confirmed True: ${formatBool(payload.truth_consent)}`,
    `Media & Website Consent: ${formatBool(payload.media_consent)}`,
  ].join('\n');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { status: 200, headers: corsHeaders(req) });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405, req);
  }

  const brevoApiKey = (Deno.env.get('BREVO_API_KEY') || '').trim();
  if (!brevoApiKey) {
    return jsonResponse(
      { error: 'Missing BREVO_API_KEY secret in Supabase Edge Functions.' },
      500,
      req
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, req);
  }

  const studentName = String(payload.student_full_name || '').trim();
  const parentName = String(payload.parent_name || '').trim();
  const parentEmail = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();
  const appliedClass = String(payload.applied_class || '').trim();

  if (!studentName || !parentName || !parentEmail || !phone || !appliedClass) {
    return jsonResponse(
      { error: 'Missing required admission enquiry fields.' },
      400,
      req
    );
  }

  const toEmail = (Deno.env.get('BREVO_TO_EMAIL') || DEFAULT_RECIPIENT_EMAIL).trim();
  const senderEmail = (Deno.env.get('BREVO_SENDER_EMAIL') || DEFAULT_SENDER_EMAIL).trim();
  const senderName = (Deno.env.get('BREVO_SENDER_NAME') || DEFAULT_SENDER_NAME).trim();

  const brevoPayload: Record<string, unknown> = {
    sender: {
      name: senderName,
      email: senderEmail,
    },
    to: [
      {
        email: toEmail,
        name: 'AKJ International School',
      },
    ],
    replyTo: {
      email: parentEmail,
      name: parentName,
    },
    subject: `New Admission Enquiry (${appliedClass}) - ${studentName}`,
    htmlContent: buildAdmissionEmailHtml(payload),
    textContent: buildAdmissionEmailText(payload),
  };

  const brevoRes = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': brevoApiKey,
    },
    body: JSON.stringify(brevoPayload),
  });

  const brevoData = await brevoRes.json().catch(() => ({}));
  if (!brevoRes.ok) {
    return jsonResponse(
      {
        error: brevoData?.message || `Brevo API failed with status ${brevoRes.status}`,
        details: brevoData,
      },
      502,
      req
    );
  }

  return jsonResponse(
    {
      sent: true,
      messageId: brevoData?.messageId || null,
      to: toEmail,
    },
    200,
    req
  );
});
