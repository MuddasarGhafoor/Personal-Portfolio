import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

const limits = { name: 100, email: 200, message: 5000 };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* how many messages one visitor can send in ten minutes. The list lives in memory,
   so it starts empty again when the server restarts */
const MAX_MESSAGES = 5;
const TIME_WINDOW = 10 * 60 * 1000;
const recentMessages = new Map<string, number[]>();

function sentTooMany(visitor: string) {
  const now = Date.now();

  recentMessages.forEach((times, key) => {
    const recent = times.filter(time => now - time < TIME_WINDOW);
    if (recent.length) recentMessages.set(key, recent);
    else recentMessages.delete(key);
  });

  const times = recentMessages.get(visitor) ?? [];
  if (times.length >= MAX_MESSAGES) return true;

  recentMessages.set(visitor, [...times, now]);
  return false;
}

/* visitors can type anything, so nothing they write may run as HTML in the email */
function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
  const visitor = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (sentTooMany(visitor)) {
    return fail('Too many messages. Please try again in a few minutes.', 429);
  }

  const data = await req.json().catch(() => null);
  const clean = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
  const name = clean(data?.name).replace(/\s+/g, ' ');
  const email = clean(data?.email);
  const message = clean(data?.message);

  if (!name || !email || !message) {
    return fail('All fields are required.', 400);
  }

  if (name.length > limits.name || email.length > limits.email || message.length > limits.message) {
    return fail('Your message is too long.', 400);
  }

  if (!emailPattern.test(email)) {
    return fail('Invalid email format.', 400);
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: { name: 'Portfolio Contact', address: process.env.EMAIL_USER },
      to: process.env.EMAIL_USER,
      replyTo: { name, address: email },
      subject: `Portfolio Contact Form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    });

    return NextResponse.json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Email sending error:', error);
    return fail('The message could not be sent.', 500);
  }
}
