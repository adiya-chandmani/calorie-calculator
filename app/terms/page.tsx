import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use | Calorie Calculator',
  description: 'Terms of use for Calorie Calculator.',
};

export default function TermsPage() {
  return (
    <div className="page">
      <div className="container stack">
        <section className="page-intro">
          <h1>Terms of Use</h1>
          <p>By using this website, you agree to use it for informational purposes only.</p>
        </section>
        <article className="legal-card card">
          <ul>
            <li>The calculator provides estimates and is not medical, nutritional, or professional advice.</li>
            <li>You are responsible for how you interpret and use the results.</li>
            <li>We may update, improve, or remove parts of the site at any time without notice.</li>
            <li>Use of the site is at your own risk.</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
