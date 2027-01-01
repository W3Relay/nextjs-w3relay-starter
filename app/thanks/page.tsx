import Link from 'next/link';

export const metadata = { title: 'Thanks — message sent' };

export default function Thanks() {
  return (
    <section className="wrap hero">
      <h1>Thanks, your message is on its way.</h1>
      <p>We&apos;ll reply soon. <Link href="/">Back home</Link>.</p>
    </section>
  );
}
