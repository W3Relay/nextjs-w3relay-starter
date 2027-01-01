# Next.js contact form starter (W3Relay)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fw3relay%2Fnextjs-w3relay-starter&env=NEXT_PUBLIC_W3RELAY_ACCESS_KEY&envDescription=Your%20W3Relay%20form%20access%20key&envLink=https%3A%2F%2Fapp.w3relay.com) [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/w3relay/nextjs-w3relay-starter)

A Next.js App Router landing page with a working contact form. The form posts from the browser to W3Relay, so there is **no API route, Server Action or database**, and it keeps working with `output: 'export'`.

**Live demo:** [w3relay.github.io/nextjs-w3relay-starter](https://w3relay.github.io/nextjs-w3relay-starter/). Sending is turned off in the demo; your own copy delivers every message.

## What you get

- A one-page site with a styled, accessible contact form (light and dark mode)
- A built-in honeypot (`botcheck`) to stop basic bots
- A thank-you page at `/thanks`
- Every submission saved before it's emailed, with retries and a readable delivery log in the W3Relay dashboard

## Set up in two minutes

1. Create a free form at [app.w3relay.com](https://app.w3relay.com) and copy its access key. The key is public: it can only submit to that one form.
2. Copy `.env.example` to `.env` and set `NEXT_PUBLIC_W3RELAY_ACCESS_KEY`.
3. Run it:

```sh
npm install
npm run dev
```

4. Submit the form. The submission lands in your inbox and in the form's Submissions tab.

Post from the browser, not a route handler: server-side posts carry no Origin header, which breaks W3Relay's domain restriction.

## Build and deploy

```sh
npm run build
```

Deploy to Vercel or Netlify as it is. For a plain static host such as GitHub Pages or Cloudflare Pages, set `output: 'export'` in `next.config.ts` and deploy the `out` folder. Add the access key as an environment variable on your host.

## Where the form lives

The form is in `components/ContactForm.tsx`. Copy it into an existing project, add fields (W3Relay keeps every field you send), or change the subject and sender name with the `subject` and `from_name` hidden fields.

## Lock it down

In the W3Relay dashboard you can restrict the form to your domain, turn on captcha, add blocklists and country filters, and send copies to Slack, Discord, Google Sheets or a webhook. Some of these need a paid plan: see [pricing](https://w3relay.com/pricing/).

## Moving from Web3Forms or Formspree?

W3Relay accepts their field names (`access_key`, `subject`, `from_name`, `redirect`, `_next`, `botcheck` and more), so switching is usually a new `action` URL and key. See the [docs](https://w3relay.com/docs/).

## License

MIT
