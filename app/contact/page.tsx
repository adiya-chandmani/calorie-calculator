import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Calorie Calculator',
  description: 'Contact Calorie Calculator.',
};

export default function ContactPage() {
  return (
    <div className="page">
      <div className="container stack">
        <section className="page-intro">
          <h1>Contact</h1>
          <p>If you want to report an issue or suggest an improvement, send a message to: hello@example.com</p>
        </section>
        <article className="legal-card card">
          <p>
            For now, this is a simple independent microtool. If the site expands, contact options and support details may be updated here.
          </p>
        </article>
      </div>
    </div>
  );
}
