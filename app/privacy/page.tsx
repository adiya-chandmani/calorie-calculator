import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Calorie Calculator',
  description: 'Privacy policy for Calorie Calculator.',
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <div className="container stack">
        <section className="page-intro">
          <h1>Privacy Policy</h1>
          <p>This site is designed to work without requiring account creation or personal profile storage.</p>
        </section>
        <article className="legal-card card">
          <ul>
            <li>We do not require you to create an account to use the calculator.</li>
            <li>Values you enter are processed in your browser to display estimated calorie targets.</li>
            <li>Basic server logs or analytics may be collected by the hosting platform for uptime, security, and performance monitoring.</li>
            <li>If you contact us by email, we may keep that message long enough to respond.</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
