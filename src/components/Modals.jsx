'use client';

import { useEffect, useState } from 'react';
import { FIRM_INFO, PRACTICE_AREAS } from '@/data/firmData';

export function BciModal({ open, onAccept }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
      <div className="modal-enter bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-brass/40 overflow-hidden">
        <div className="bg-navy px-6 py-5 border-b border-white/10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-1">
            Statutory Notice
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
            Bar Council of India Disclaimer
          </h3>
        </div>
        <div className="p-6 sm:p-7 text-sm text-slate-700 leading-relaxed space-y-3 custom-scroll max-h-[60vh] overflow-y-auto">
          <p>
            As per the rules of the <strong>Bar Council of India</strong> (Rule 36, Chapter II, Part VI), advocates and law firms are not permitted to solicit work or advertise. By clicking <strong>&ldquo;I Agree &amp; Enter&rdquo;</strong> below, the user acknowledges that:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from <strong>{FIRM_INFO.name}</strong> to solicit any work through this website.
            </li>
            <li>
              The user wishes to gain more information about {FIRM_INFO.name} for their own information and use.
            </li>
            <li>
              The information provided herein is purely informational and should not be construed as legal advice or creating an advocate-client relationship.
            </li>
          </ul>
        </div>
        <div className="px-6 py-4 bg-ivory border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onAccept}
            className="px-6 py-2.5 rounded-md bg-navy hover:bg-navy-light text-white font-semibold text-sm transition"
          >
            I Agree &amp; Enter
          </button>
        </div>
      </div>
    </div>
  );
}

export function PracticeModal({ practice, onClose, onConsult }) {
  if (!practice) return null;

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-enter bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-navy px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-1">
              {practice.num} &mdash; Practice Area
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {practice.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-brass p-1"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 sm:p-7 space-y-5 custom-scroll max-h-[65vh] overflow-y-auto">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{practice.summary}</p>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Key Statutes &amp; Frameworks
            </div>
            <div className="flex flex-wrap gap-2">
              {practice.statutes.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded bg-ivory border border-slate-200 text-xs font-medium text-navy"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Typical Scope &amp; Representation
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
              {practice.scope.map((sc) => (
                <li key={sc}>{sc}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="px-6 py-4 bg-ivory border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md border border-slate-300 text-slate-700 hover:bg-white text-sm font-medium transition"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onConsult(practice.title)}
            className="px-5 py-2.5 rounded-md bg-brass hover:bg-brass-light text-navy font-semibold text-sm transition"
          >
            Consult on this matter
          </button>
        </div>
      </div>
    </div>
  );
}

export function ConsultModal({ open, preselectedPractice, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [practice, setPractice] = useState(PRACTICE_AREAS[0].title);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [formattedBody, setFormattedBody] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setName('');
      setPhone('');
      setEmail('');
      setPractice(preselectedPractice || PRACTICE_AREAS[0].title);
      setMessage('');
      setWebsite('');
      setIsSubmitting(false);
      setErrorMsg('');
      setSubmitted(false);
      setMailtoHref('');
      setFormattedBody('');
      setCopied(false);
    }
  }, [open, preselectedPractice]);

  if (!open) return null;

  const buildMailFallback = (cleanName, cleanPhone, cleanEmail, cleanMsg) => {
    const subject = `Consultation Request: ${practice} — ${cleanName}`;
    const body = [
      `Dear ${FIRM_INFO.name} Counsel,`,
      '',
      'I would like to schedule a legal consultation. Please find my details below:',
      '',
      `Full Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Email: ${cleanEmail || 'Not provided'}`,
      `Practice Area: ${practice}`,
      '',
      'Brief Summary of Matter:',
      cleanMsg || 'No additional summary provided.',
      '',
      'Regards,',
      cleanName,
    ].join('\n');

    const href = `mailto:${FIRM_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormattedBody(body);
    setMailtoHref(href);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    buildMailFallback(cleanName, cleanPhone, cleanEmail, cleanMsg);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          practice,
          message: cleanMsg,
          website,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMsg(
          data?.error || 'Could not send inquiry automatically. You can use the email app option below.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Network error while sending. Please check your connection or use the email app option below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = () => {
    if (!formattedBody || !navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(formattedBody).then(() => setCopied(true));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultModalTitle"
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="modal-enter bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-navy px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-1">
              Confidential Email Inquiry
            </div>
            <h3 id="consultModalTitle" className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Schedule a Consultation
            </h3>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="text-white/70 hover:text-brass p-1 disabled:opacity-50"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {submitted ? (
            <div className="space-y-4 panel-fade">
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900 flex items-start gap-3">
                <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <div className="font-semibold mb-1">Consultation Request Delivered</div>
                  Thank you, <strong>{name.trim()}</strong>. Your inquiry has been sent directly to{' '}
                  <strong>{FIRM_INFO.name}</strong> ({FIRM_INFO.email}). Our office responds within one working day.
                </div>
              </div>

              <div className="text-xs text-slate-500">
                For urgent court matters, call directly at{' '}
                <a href={FIRM_INFO.phoneHref} className="font-semibold text-navy hover:text-brass">
                  {FIRM_INFO.phoneDisplay}
                </a>
                .
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Hidden Honeypot for Spam Prevention */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {errorMsg && (
                <div role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3.5 text-xs sm:text-sm text-red-800 space-y-2.5">
                  <div className="font-medium">{errorMsg}</div>
                  {mailtoHref && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-navy hover:bg-navy-light text-white font-semibold text-xs transition"
                      >
                        Open Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-red-300 bg-white hover:bg-red-50 text-red-900 font-semibold text-xs transition"
                      >
                        {copied ? 'Copied!' : 'Copy Inquiry Details'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="cName" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  id="cName"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass disabled:bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cPhone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Phone *
                  </label>
                  <input
                    id="cPhone"
                    type="tel"
                    required
                    disabled={isSubmitting}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass disabled:bg-slate-50"
                  />
                </div>
                <div>
                  <label htmlFor="cEmail" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Email
                  </label>
                  <input
                    id="cEmail"
                    type="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass disabled:bg-slate-50"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cPractice" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Practice Area
                </label>
                <select
                  id="cPractice"
                  disabled={isSubmitting}
                  value={practice}
                  onChange={(e) => setPractice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm bg-white focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass disabled:bg-slate-50"
                >
                  {PRACTICE_AREAS.map((item) => (
                    <option key={item.num} value={item.title}>
                      {item.num}. {item.title}
                    </option>
                  ))}
                  <option value="General Legal Inquiry">General Legal Inquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="cMessage" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Brief Summary of Matter
                </label>
                <textarea
                  id="cMessage"
                  rows={3}
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share court/forum, urgency, or notice date (do not include confidential secrets)."
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass disabled:bg-slate-50"
                />
              </div>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-4 py-2.5 rounded-md border border-slate-300 text-slate-700 hover:bg-ivory text-sm font-medium transition disabled:opacity-50"
            >
              Close
            </button>
            {!submitted && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-md bg-navy hover:bg-navy-light text-white font-semibold text-sm transition inline-flex items-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin text-brass" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 text-brass" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Submit Request
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-enter bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-navy px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brass mb-1.5">
              {article.date}
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-brass p-1 shrink-0"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 sm:p-8 text-sm sm:text-base text-slate-700 leading-relaxed space-y-4 custom-scroll max-h-[65vh] overflow-y-auto">
          {article.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="px-6 py-4 bg-ivory border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500">Informational legal note &mdash; not legal advice.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-md bg-navy text-white text-sm font-semibold hover:bg-navy-light transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
