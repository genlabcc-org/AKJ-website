import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import { supabase, packLegacyAdmissionPayload } from '../supabase';
import { sendAdmissionEmailNotification } from '../utils/admissionEmail';
import './Admission.css';

const GENDER_OPTIONS = ['Male', 'Female'];

const GRADE_OPTIONS = ['EY1', 'EY2', 'EY3', 'Gr 1', 'Gr 2', 'Gr 3', 'Gr 4', 'Gr 5', 'Gr 6', 'Gr 7', 'Gr 8', 'Gr 9'];

const HEAR_ABOUT_OPTIONS = ['Referral', 'Advertisement', 'Social media', 'Self'];

const TODAY_ISO = new Date().toISOString().split('T')[0];

const INITIAL_FORM_DATA = {
  studentFullName: '',
  dateOfBirth: '',
  gender: '',
  gradeApplying: '',
  parentName: '',
  relationship: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  pinCode: '',
  previousSchool: '',
  classLastStudied: '',
  hearAbout: '',
  message: '',
  truthConsent: false,
  mediaConsent: false,
};

export default function Admission() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [dobFocused, setDobFocused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSingleChoice = (field, option) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field] === option ? '' : option,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!formData.gender) {
      setSubmitError('Please select the student’s gender.');
      return;
    }

    if (!formData.gradeApplying) {
      setSubmitError('Please select the grade applying for.');
      return;
    }

    if (!supabase) {
      setSubmitError('Supabase is not configured. Please check your environment settings.');
      return;
    }

    setIsSubmitting(true);

    const now = new Date();

    const fullName = formData.studentFullName.trim();
    const nameParts = fullName.split(/\s+/);
    const firstName = nameParts[0] || fullName;
    const lastName = nameParts.slice(1).join(' ') || '-';

    const extendedRecord = {
      student_full_name: fullName,
      first_name: firstName,
      last_name: lastName,
      date_of_birth: formData.dateOfBirth,
      gender: formData.gender,
      applied_class: formData.gradeApplying,
      parent_name: formData.parentName.trim(),
      relationship: formData.relationship.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      pin_code: formData.pinCode.trim(),
      previous_school: formData.previousSchool.trim() || null,
      class_last_studied: formData.classLastStudied.trim() || null,
      hear_about: formData.hearAbout || null,
      message: formData.message.trim() || null,
      truth_consent: formData.truthConsent,
      media_consent: formData.mediaConsent,
      status: 'Pending',
    };

    const legacyRecord = packLegacyAdmissionPayload(extendedRecord);

    try {
      let { error } = await supabase.from('admissions').insert([extendedRecord]);

      if (error) {
        const retry = await supabase.from('admissions').insert([legacyRecord]);
        error = retry.error;
      }

      if (error) {
        setSubmitError(error.message || 'Unable to submit enquiry to Supabase. Please try again.');
        setIsSubmitting(false);
        return;
      }

      try {
        const existing = JSON.parse(localStorage.getItem('akj_admission_applications') || '[]');
        localStorage.setItem(
          'akj_admission_applications',
          JSON.stringify([
            {
              id: Date.now(),
              ...extendedRecord,
              created_at: now.toISOString(),
            },
            ...existing,
          ])
        );
      } catch {
        // ignore localStorage errors
      }

      const emailResult = await sendAdmissionEmailNotification(extendedRecord);
      if (!emailResult.sent) {
        console.warn('Admission email notification warning:', emailResult.error);
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.message || 'Network error submitting enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setDobFocused(false);
    setSubmitError('');
    setSubmitted(false);
  };

  return (
    <div className="admission-page">
      <PageHero
        title={
          <>
            <span className="site-hero-mainline">Admission Enquiry.</span>
            <span className="site-hero-subline">Academic Year 2026–27.</span>
          </>
        }
        subtitle="AKJ International School · Kumaracoil Junction, Thuckalay · EY1 to Gr 9"
      />

      <section className="admission-form-section">
        <div className="admission-form-container">
          {submitted ? (
            <div className="admission-form-success">
              <span className="admission-success-badge">
                ✓ ENQUIRY SUBMITTED
              </span>
              <h2 className="admission-success-heading">Thank You for Your Enquiry</h2>
              <p className="admission-success-text">
                We have received the admission enquiry for{' '}
                <strong>{formData.studentFullName}</strong> ({formData.gradeApplying}). Our
                office at AKJ International School will call you to confirm the next steps.
              </p>

              <div className="admission-summary-grid">
                <div className="admission-summary-item">
                  <span className="admission-summary-label">STUDENT FULL NAME</span>
                  <span className="admission-summary-val">{formData.studentFullName}</span>
                </div>
                <div className="admission-summary-item">
                  <span className="admission-summary-label">GRADE APPLYING FOR</span>
                  <span className="admission-summary-val">{formData.gradeApplying}</span>
                </div>
                <div className="admission-summary-item">
                  <span className="admission-summary-label">DATE OF BIRTH &amp; GENDER</span>
                  <span className="admission-summary-val">
                    {formData.dateOfBirth} · {formData.gender}
                  </span>
                </div>
                <div className="admission-summary-item">
                  <span className="admission-summary-label">PARENT / GUARDIAN</span>
                  <span className="admission-summary-val">
                    {formData.parentName} ({formData.relationship}) · {formData.phone}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="admission-submit-btn"
                style={{ marginTop: '24px', width: 'auto', padding: '12px 28px' }}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="admission-form" noValidate={false}>
              {/* 1. STUDENT DETAILS */}
              <div className="admission-section-block">
                <h2 className="admission-section-heading">STUDENT DETAILS</h2>
                <div className="admission-form-grid">
                  <div className="admission-field-col">
                    <input
                      id="studentFullName"
                      name="studentFullName"
                      type="text"
                      required
                      value={formData.studentFullName}
                      onChange={handleChange}
                      placeholder="Student's full name"
                      className="admission-input"
                      autoComplete="name"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="dateOfBirth"
                      name="dateOfBirth"
                      type={dobFocused || formData.dateOfBirth ? 'date' : 'text'}
                      required
                      placeholder="Date of birth"
                      value={formData.dateOfBirth}
                      onFocus={() => setDobFocused(true)}
                      onBlur={() => setDobFocused(false)}
                      onChange={handleChange}
                      max={TODAY_ISO}
                      className="admission-input admission-date-input"
                    />
                  </div>

                  <div className="admission-field-col admission-span-2">
                    <div className="admission-inline-choice-group">
                      <span className="admission-inline-label">Gender:</span>
                      <div className="admission-choice-list">
                        {GENDER_OPTIONS.map((option) => (
                          <label key={option} className="admission-choice-item">
                            <input
                              type="checkbox"
                              checked={formData.gender === option}
                              onChange={() => handleSingleChoice('gender', option)}
                              className="admission-checkbox"
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="admission-field-col admission-span-2">
                    <div className="admission-inline-choice-group">
                      <span className="admission-inline-label">Grade applying for:</span>
                      <div className="admission-choice-list">
                        {GRADE_OPTIONS.map((grade) => (
                          <label key={grade} className="admission-choice-item">
                            <input
                              type="checkbox"
                              checked={formData.gradeApplying === grade}
                              onChange={() => handleSingleChoice('gradeApplying', grade)}
                              className="admission-checkbox"
                            />
                            <span>{grade}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. PARENT OR GUARDIAN */}
              <div className="admission-section-block">
                <h2 className="admission-section-heading">PARENT OR GUARDIAN</h2>
                <div className="admission-form-grid">
                  <div className="admission-field-col">
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="Name"
                      className="admission-input"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="relationship"
                      name="relationship"
                      type="text"
                      required
                      value={formData.relationship}
                      onChange={handleChange}
                      placeholder="Relationship to student"
                      className="admission-input"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      className="admission-input"
                      autoComplete="tel"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="admission-input"
                      autoComplete="email"
                    />
                  </div>
                </div>
              </div>

              {/* 3. ADDRESS */}
              <div className="admission-section-block">
                <h2 className="admission-section-heading">ADDRESS</h2>
                <div className="admission-form-grid">
                  <div className="admission-field-col admission-span-2">
                    <input
                      id="address"
                      name="address"
                      type="text"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Address"
                      className="admission-input"
                      autoComplete="street-address"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="admission-input"
                      autoComplete="address-level2"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="pinCode"
                      name="pinCode"
                      type="text"
                      required
                      value={formData.pinCode}
                      onChange={handleChange}
                      placeholder="PIN code"
                      className="admission-input"
                      autoComplete="postal-code"
                    />
                  </div>
                </div>
              </div>

              {/* 4. OTHER DETAILS */}
              <div className="admission-section-block">
                <h2 className="admission-section-heading">OTHER DETAILS</h2>
                <div className="admission-form-grid">
                  <div className="admission-field-col">
                    <input
                      id="previousSchool"
                      name="previousSchool"
                      type="text"
                      value={formData.previousSchool}
                      onChange={handleChange}
                      placeholder="Previous school (if any)"
                      className="admission-input"
                    />
                  </div>

                  <div className="admission-field-col">
                    <input
                      id="classLastStudied"
                      name="classLastStudied"
                      type="text"
                      value={formData.classLastStudied}
                      onChange={handleChange}
                      placeholder="Class last studied"
                      className="admission-input"
                    />
                  </div>

                  <div className="admission-field-col admission-span-2">
                    <div className="admission-inline-choice-group">
                      <span className="admission-inline-label">How did you hear about AKJ?</span>
                      <div className="admission-choice-list">
                        {HEAR_ABOUT_OPTIONS.map((source) => (
                          <label key={source} className="admission-choice-item">
                            <input
                              type="checkbox"
                              checked={formData.hearAbout === source}
                              onChange={() => handleSingleChoice('hearAbout', source)}
                              className="admission-checkbox"
                            />
                            <span>{source}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="admission-field-col admission-span-2">
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message (optional)"
                      className="admission-input admission-textarea"
                    />
                  </div>
                </div>
              </div>

              {/* 5. CONSENT */}
              <div className="admission-section-block">
                <h2 className="admission-section-heading">CONSENT</h2>
                <div className="admission-consent-stack">
                  <div className="admission-consent-row">
                    <input
                      type="checkbox"
                      id="admission-truth-consent"
                      name="truthConsent"
                      required
                      checked={formData.truthConsent}
                      onChange={handleChange}
                      className="admission-checkbox"
                    />
                    <label htmlFor="admission-truth-consent" className="admission-consent-label">
                      The information I have given is true to the best of my knowledge.
                    </label>
                  </div>

                  <div className="admission-consent-row">
                    <input
                      type="checkbox"
                      id="admission-media-consent"
                      name="mediaConsent"
                      checked={formData.mediaConsent}
                      onChange={handleChange}
                      className="admission-checkbox"
                    />
                    <label htmlFor="admission-media-consent" className="admission-consent-label">
                      I give permission for my child&apos;s name and photograph to appear on the AKJ
                      website and social media.
                    </label>
                  </div>
                </div>
              </div>

              {submitError && (
                <div className="admission-error-banner" role="alert">
                  {submitError}
                </div>
              )}

              {/* SUBMIT BUTTON & NOTE */}
              <div className="admission-submit-row">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="admission-submit-btn"
                >
                  <span>{isSubmitting ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
                <span className="admission-submit-note">
                  Our office will call you to confirm the next steps.
                </span>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
