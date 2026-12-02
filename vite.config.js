import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatOptional(val) {
  const s = String(val ?? '').trim();
  return s || '—';
}

function buildAdmissionHtml(payload) {
  const rows = [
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
    ['Information Confirmed True', payload.truth_consent ? 'Yes' : 'No'],
    ['Media & Website Consent', payload.media_consent ? 'Yes' : 'No'],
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
            <tbody>${rowsHtml}</tbody>
          </table>
          <p style="margin: 18px 0 0; color: #6b7280; font-size: 12px;">
            You can reply directly to this email to respond to ${escapeHtml(payload.parent_name)} (${escapeHtml(payload.email)}).
          </p>
        </div>
      </div>
    </div>
  `;
}

function admissionEmailDevPlugin(env) {
  return {
    name: 'admission-email-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/send-admission-email', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed.' }));
          return;
        }

        const brevoApiKey = (env.BREVO_API_KEY || '').trim();
        if (!brevoApiKey) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Missing BREVO_API_KEY in .env.' }));
          return;
        }

        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');

          const studentName = String(payload.student_full_name || '').trim();
          const parentName = String(payload.parent_name || '').trim();
          const parentEmail = String(payload.email || '').trim();
          const phone = String(payload.phone || '').trim();
          const appliedClass = String(payload.applied_class || '').trim();

          if (!studentName || !parentName || !parentEmail || !phone || !appliedClass) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing required admission enquiry fields.' }));
            return;
          }

          const toEmail = (env.BREVO_TO_EMAIL || 'akjinternationalschool@gmail.com').trim();
          const senderEmail = (env.BREVO_SENDER_EMAIL || 'akjinternationalschool@gmail.com').trim();

          const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
              accept: 'application/json',
              'content-type': 'application/json',
              'api-key': brevoApiKey,
            },
            body: JSON.stringify({
              sender: {
                name: 'AKJ International School Admissions',
                email: senderEmail,
              },
              to: [{ email: toEmail, name: 'AKJ International School' }],
              replyTo: { email: parentEmail, name: parentName },
              subject: `New Admission Enquiry (${appliedClass}) - ${studentName}`,
              htmlContent: buildAdmissionHtml(payload),
            }),
          });

          const brevoData = await brevoRes.json().catch(() => ({}));
          res.setHeader('Content-Type', 'application/json');
          if (!brevoRes.ok) {
            console.error('[Brevo Admission Email Error]', brevoRes.status, brevoData);
            res.statusCode = 502;
            res.end(
              JSON.stringify({
                error: brevoData?.message || `Brevo API failed (${brevoRes.status})`,
              })
            );
            return;
          }

          res.statusCode = 200;
          res.end(JSON.stringify({ sent: true, messageId: brevoData?.messageId || null, to: toEmail }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err?.message || 'Internal error sending admission email.' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), admissionEmailDevPlugin(env)],
  };
});
