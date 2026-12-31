import ContactForm from '@/components/ContactForm';

const features = [
  { title: 'No backend code', body: 'The form posts from the browser to W3Relay. No route handler, no Server Action, no secrets.' },
  { title: 'Static export ready', body: 'Flip on output: "export" and host anywhere. The form keeps working.' },
  { title: 'Nothing gets lost', body: 'Every submission is stored before email goes out, with retries and a delivery log.' },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <h1>Ship the landing page today. The contact form already works.</h1>
        <p>Add your W3Relay access key as an environment variable, deploy, and messages start arriving in your inbox.</p>
      </section>
      <section id="features" className="wrap grid">
        {features.map((f) => (
          <article key={f.title} className="card"><h3>{f.title}</h3><p>{f.body}</p></article>
        ))}
      </section>
      <section id="contact" className="wrap contact">
        <h2>Contact us</h2>
        <div className="card"><ContactForm /></div>
      </section>
    </>
  );
}
