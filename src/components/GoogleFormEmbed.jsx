import React from 'react';
import { getGoogleFormEmbedInfo } from '../supabase';
import './GoogleFormEmbed.css';

export default function GoogleFormEmbed({ url, height = 900, title = 'Form' }) {
  const info = getGoogleFormEmbedInfo(url);
  if (!info) return null;

  return (
    <section
      className="akj-google-form-section"
      data-no-gsap-text="true"
      aria-label={title}
    >
      {info.embedSrc ? (
        <div className="akj-google-form-frame-wrap">
          <iframe
            src={info.embedSrc}
            width="100%"
            height={height}
            className="akj-google-form-iframe"
            title={title}
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>
      ) : (
        <div className="akj-google-form-fallback">
          <p className="akj-google-form-fallback-text">
            This form link opens directly in Google Forms.
          </p>
        </div>
      )}

      <div className="akj-google-form-footer">
        <a
          href={info.url}
          target="_blank"
          rel="noreferrer"
          className="akj-google-form-link"
        >
          Open form in new tab
        </a>
      </div>
    </section>
  );
}
