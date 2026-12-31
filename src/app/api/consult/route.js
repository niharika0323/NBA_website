import { NextResponse } from 'next/server';
import { FIRM_INFO } from '@/data/firmData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value, maxLength = 2000) {
  return String(value ?? '')
    .trim()
    .slice(0, maxLength);
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam check
    if (body?.website) {
      return NextResponse.json({ ok: true, message: 'Inquiry received.' });
    }

    const name = sanitize(body?.name, 120);
    const phone = sanitize(body?.phone, 40);
    const email = sanitize(body?.email, 160);
    const practice = sanitize(body?.practice, 160) || 'General Legal Inquiry';
    const message = sanitize(body?.message, 3000) || 'No additional summary provided.';

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, '').length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid contact phone number.' },
        { status: 400 }
      );
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const targetEmail = process.env.CONSULT_TO_EMAIL || FIRM_INFO.email;
    const subject = `Consultation Request: ${practice} — ${name}`;
    const textContent = [
      `New Consultation Inquiry — ${FIRM_INFO.name}`,
      '--------------------------------------------------',
      `Full Name:     ${name}`,
      `Phone:         ${phone}`,
      `Email:         ${email || 'Not provided'}`,
      `Practice Area: ${practice}`,
      '',
      'Brief Summary of Matter:',
      message,
    ].join('\n');

    // Option 1: Resend API (Free tier: 3,000 emails/month, 100/day)
    if (process.env.RESEND_API_KEY) {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || `${FIRM_INFO.name} <onboarding@resend.dev>`;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [targetEmail],
          reply_to: email || undefined,
          subject,
          text: textContent,
        }),
      });

      if (!resendRes.ok) {
        const errData = await resendRes.json().catch(() => ({}));
        return NextResponse.json(
          { error: errData?.message || 'Unable to deliver email via Resend.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: 'resend',
        message: 'Consultation inquiry delivered.',
      });
    }

    // Option 2: Web3Forms API (Free tier: 250 submissions/month)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const web3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: name,
          email: email || targetEmail,
          phone,
          practice_area: practice,
          message,
        }),
      });

      const web3Data = await web3Res.json().catch(() => ({}));
      if (!web3Res.ok || !web3Data?.success) {
        return NextResponse.json(
          { error: web3Data?.message || 'Unable to deliver email via Web3Forms.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: 'web3forms',
        message: 'Consultation inquiry delivered.',
      });
    }

    // Neither email provider key is configured yet
    return NextResponse.json(
      {
        configured: false,
        error:
          'Direct email service is not configured yet. Please send via your email app or call us directly.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request. Please try again.' },
      { status: 400 }
    );
  }
}
