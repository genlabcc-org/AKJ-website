import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY;

export const BLOG_IMAGES_BUCKET = 'blog-images';
export const TEAM_PHOTOS_BUCKET = 'team-photos';

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

/**
 * Packs category, content, and images into the existing `avatar` text column
 * when the Supabase `blogs` table has not yet had `category`, `content`, or `images`
 * columns added via ALTER TABLE.
 */
export function packLegacyBlogPayload(basePayload, { category, content, images, form_url }) {
  return {
    ...basePayload,
    avatar: JSON.stringify({
      __akj_meta: true,
      category: category || null,
      content: content || '',
      images: Array.isArray(images) ? images : [],
      form_url: form_url || null,
      originalAvatar: basePayload.avatar ?? null,
    }),
  };
}

/**
 * Normalizes a blog row fetched from Supabase, unpacking any metadata stored
 * in `avatar` if the table is still using the initial column schema.
 */
export function normalizeBlogRow(row) {
  if (!row || typeof row !== 'object') return row;

  if (typeof row.avatar === 'string' && row.avatar.startsWith('{"__akj_meta":true')) {
    try {
      const parsed = JSON.parse(row.avatar);
      return {
        ...row,
        category: row.category || parsed.category || null,
        content: row.content || parsed.content || '',
        form_url: row.form_url || parsed.form_url || null,
        images:
          Array.isArray(row.images) && row.images.length > 0
            ? row.images
            : Array.isArray(parsed.images)
              ? parsed.images
              : row.thumb
                ? [row.thumb]
                : [],
        avatar: parsed.originalAvatar ?? null,
      };
    } catch {
      return row;
    }
  }

  return row;
}

/**
 * Sanitizes and extracts an HTTP(S) URL from plain input or a pasted
 * Google Forms `<iframe src="...">` embed snippet.
 */
export function cleanUrl(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') return '';
  let candidate = rawInput.trim();
  if (!candidate) return '';

  const iframeSrcMatch = candidate.match(/<iframe[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    candidate = iframeSrcMatch[1].trim();
  }

  candidate = candidate.replace(/^["']|["']$/g, '').trim();
  if (!candidate) return '';

  if (/^(?:javascript|data|vbscript):/i.test(candidate)) {
    return '';
  }

  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

/**
 * Resolves a stored or pasted Google Form URL into an embeddable iframe src,
 * detecting `forms.gle` short links that browsers refuse to frame.
 */
export function getGoogleFormEmbedInfo(rawUrl) {
  const url = cleanUrl(rawUrl);
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    if (hostname === 'forms.gle' || hostname.endsWith('.forms.gle')) {
      return {
        url,
        embedSrc: null,
        isShortLink: true,
        isGoogleForm: true,
      };
    }

    if (hostname === 'docs.google.com' && parsed.pathname.includes('/forms')) {
      const embedUrl = new URL(url);
      if (embedUrl.pathname.endsWith('/edit')) {
        embedUrl.pathname = embedUrl.pathname.replace(/\/edit$/, '/viewform');
      }
      if (embedUrl.pathname.includes('/viewform')) {
        embedUrl.searchParams.set('embedded', 'true');
      }
      return {
        url,
        embedSrc: embedUrl.toString(),
        isShortLink: false,
        isGoogleForm: true,
      };
    }

    return {
      url,
      embedSrc: url,
      isShortLink: false,
      isGoogleForm: false,
    };
  } catch {
    return null;
  }
}

/**
 * Parses a video URL (YouTube, YouTube Shorts, Instagram Reel, or direct video)
 * into an embeddable player configuration and optional thumbnail.
 */
export function getVideoEmbedInfo(rawUrl) {
  const url = (rawUrl || '').trim();
  if (!url) return null;

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      thumb: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  const igMatch = url.match(/instagram\.com\/(?:reel|reels|p)\/([a-zA-Z0-9_-]+)/);
  if (igMatch && igMatch[1]) {
    const code = igMatch[1];
    return {
      type: 'iframe',
      src: `https://www.instagram.com/reel/${code}/embed`,
      thumb: null,
    };
  }

  return {
    type: 'video',
    src: url,
    thumb: null,
  };
}

/**
 * Packs the new Admission Enquiry (Academic Year 2026–27) form fields into the
 * legacy 8-column `public.admissions` schema (`first_name`, `last_name`,
 * `email`, `phone`, `date_of_birth`, `applied_class`, `address`, `status`) so
 * that every single field is preserved and cleanly unpacked even if the SQL
 * `ALTER TABLE public.admissions ADD COLUMN ...` statements have not been run yet.
 */
export function packLegacyAdmissionPayload(extendedRecord) {
  return {
    first_name: extendedRecord.first_name,
    last_name: extendedRecord.last_name,
    email: extendedRecord.email,
    phone: extendedRecord.phone,
    date_of_birth: extendedRecord.date_of_birth,
    applied_class: extendedRecord.applied_class,
    address: JSON.stringify({
      __akj_admission_v2: true,
      student_full_name: extendedRecord.student_full_name,
      gender: extendedRecord.gender,
      parent_name: extendedRecord.parent_name,
      relationship: extendedRecord.relationship,
      address: extendedRecord.address,
      city: extendedRecord.city,
      pin_code: extendedRecord.pin_code,
      previous_school: extendedRecord.previous_school,
      class_last_studied: extendedRecord.class_last_studied,
      hear_about: extendedRecord.hear_about,
      message: extendedRecord.message,
      truth_consent: extendedRecord.truth_consent,
      media_consent: extendedRecord.media_consent,
    }),
    status: extendedRecord.status || 'Pending',
  };
}

/**
 * Normalizes an admission row fetched from Supabase, unpacking any new form fields
 * whether they are stored in dedicated columns or packed in `address`.
 */
export function normalizeAdmissionRow(row) {
  if (!row || typeof row !== 'object') return row;

  let unpacked = {};
  let cleanAddress = row.address || '';

  if (typeof row.address === 'string' && row.address.startsWith('{"__akj_admission_v2":true')) {
    try {
      const parsed = JSON.parse(row.address);
      unpacked = parsed;
      cleanAddress = parsed.address || '';
    } catch {
      // keep raw
    }
  } else if (typeof row.address === 'string' && row.address.includes(' | Gender: ')) {
    // Parse pipe-separated legacy fallback format if any row was saved that way
    const parts = row.address.split(' | ');
    const addrHead = parts[0] || '';
    const cityMatch = addrHead.match(/^(.*),\s*([^-]+)\s*-\s*(.+)$/);
    if (cityMatch) {
      cleanAddress = cityMatch[1].trim();
      unpacked.city = cityMatch[2].trim();
      unpacked.pin_code = cityMatch[3].trim();
    } else {
      cleanAddress = addrHead;
    }
    parts.slice(1).forEach((segment) => {
      if (segment.startsWith('Gender: ')) {
        unpacked.gender = segment.replace('Gender: ', '').trim();
      } else if (segment.startsWith('Parent: ')) {
        const pMatch = segment.replace('Parent: ', '').match(/^(.*)\s*\((.*)\)$/);
        if (pMatch) {
          unpacked.parent_name = pMatch[1].trim();
          unpacked.relationship = pMatch[2].trim();
        } else {
          unpacked.parent_name = segment.replace('Parent: ', '').trim();
        }
      } else if (segment.startsWith('Prev School: ')) {
        const sMatch = segment.replace('Prev School: ', '').match(/^(.*?)(?:\s*\((.*)\))?$/);
        if (sMatch) {
          unpacked.previous_school = sMatch[1].trim();
          if (sMatch[2]) unpacked.class_last_studied = sMatch[2].trim();
        }
      } else if (segment.startsWith('Source: ')) {
        unpacked.hear_about = segment.replace('Source: ', '').trim();
      } else if (segment.startsWith('Msg: ')) {
        unpacked.message = segment.replace('Msg: ', '').trim();
      } else if (segment.startsWith('Media Consent: ')) {
        unpacked.media_consent = segment.replace('Media Consent: ', '').trim().toLowerCase() === 'yes';
      }
    });
  }

  const fallbackName = [
    row.first_name || row.firstName || '',
    row.last_name && row.last_name !== '-' ? row.last_name : row.lastName || '',
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  return {
    ...row,
    student_full_name:
      row.student_full_name ||
      row.studentFullName ||
      unpacked.student_full_name ||
      fallbackName,
    gender: row.gender || unpacked.gender || '',
    applied_class: row.applied_class || row.appliedClass || '',
    date_of_birth: row.date_of_birth || row.dateOfBirth || '',
    parent_name: row.parent_name || row.parentName || unpacked.parent_name || '',
    relationship: row.relationship || unpacked.relationship || '',
    address: cleanAddress,
    city: row.city || unpacked.city || '',
    pin_code: row.pin_code || row.pinCode || unpacked.pin_code || '',
    previous_school: row.previous_school || row.previousSchool || unpacked.previous_school || '',
    class_last_studied:
      row.class_last_studied || row.classLastStudied || unpacked.class_last_studied || '',
    hear_about: row.hear_about || row.hearAbout || unpacked.hear_about || '',
    message: row.message || unpacked.message || '',
    truth_consent: row.truth_consent ?? unpacked.truth_consent ?? true,
    media_consent: row.media_consent ?? unpacked.media_consent ?? false,
  };
}
