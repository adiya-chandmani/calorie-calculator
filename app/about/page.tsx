import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Calorie Calculator',
  description: 'Learn what this calorie calculator does, how it estimates daily calorie needs, and how to use the results responsibly.',
};

export default function AboutPage() {
  return (
    <div className="page">
      <div className="container stack">
        <section className="page-intro">
          <h1>About Calorie Calculator</h1>
          <p>
            Calorie Calculator is a lightweight tool built to answer one of the most common fitness questions on the web: how many calories should I eat each day?
          </p>
        </section>
        <article className="legal-card card">
          <p>
            The tool uses the Mifflin-St Jeor equation to estimate basal metabolic rate and combines it with a standard activity multiplier to estimate maintenance calories.
            It then shows simple weight loss and weight gain targets to make the output actionable.
          </p>
          <p>
            The site is intentionally fast, accessible, and static-first so it loads well on mobile and works cleanly as a focused microtool.
          </p>
        </article>
      </div>
    </div>
  );
}
