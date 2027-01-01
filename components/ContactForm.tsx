'use client';

import { useState, type FormEvent } from 'react';

type Status = { state: 'idle' | 'pending' | 'success' | 'error'; message?: string };

const ENDPOINT = 'https://api.w3relay.com/submit';
// Demo mode (NEXT_PUBLIC_W3RELAY_DEMO=true) keeps the form visible but sends nothing.
const DEMO = process.env.NEXT_PUBLIC_W3RELAY_DEMO === 'true';

/**
 * W3Relay contact form. Posts from the browser (not an API route or Server Action),
 * so it works on Vercel, Netlify, Cloudflare Pages and `output: 'export'`.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const accessKey = process.env.NEXT_PUBLIC_W3RELAY_ACCESS_KEY ?? 'YOUR_ACCESS_KEY';

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (DEMO) {
      form.reset();
      setStatus({ state: 'success', message: 'Demo only: nothing was sent. In your own copy, this message goes to your inbox.' });
      return;
    }
    setStatus({ state: 'pending' });

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json: { success: boolean; message?: string } = await res.json();
      if (json.success) {
        form.reset();
        setStatus({ state: 'success', message: 'Thanks! Your message is on its way.' });
      } else {
        setStatus({ state: 'error', message: json.message ?? 'Something went wrong. Please try again.' });
      }
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please try again.' });
    }
  }

  return (
    <form className="form" action={ENDPOINT} method="POST" onSubmit={onSubmit}>
      {DEMO && (
        <p className="demo">Live demo: sending is turned off here. Deploy your own copy with your W3Relay access key to receive messages.</p>
      )}
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="New message from {site}" />
      <input type="hidden" name="from_name" value="Website contact form" />
      {/* Honeypot: bots tick it, people never see it. Keep the inline style. */}
      <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      <div className="row">
        <label>
          <span>Name</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} required />
      </label>

      <button type="submit" disabled={status.state === 'pending'}>
        {status.state === 'pending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="status" data-state={status.state} role="status" aria-live="polite">
        {status.message}
      </p>
    </form>
  );
}
