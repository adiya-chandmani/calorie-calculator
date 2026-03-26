import { CalorieCalculator } from '@/components/CalorieCalculator';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy card">
            <span className="badge">Free • Fast • SEO-friendly</span>
            <h1>Calorie calculator for maintenance, fat loss, and lean gain</h1>
            <p>
              Estimate your daily calorie needs using age, height, weight, sex, and activity level.
              This calorie calculator gives you a maintenance target plus realistic deficit and surplus options in seconds.
            </p>
            <div className="stats" aria-label="Benefits">
              <div className="stat"><strong>Instant results</strong><span>No signup, no clutter.</span></div>
              <div className="stat"><strong>Goal targets</strong><span>Loss, maintenance, gain.</span></div>
              <div className="stat"><strong>Mobile friendly</strong><span>Built for quick checks.</span></div>
            </div>
          </div>
          <CalorieCalculator />
        </div>
      </section>

      <section className="section">
        <div className="container content-grid">
          <article className="info-card card">
            <h2>How the calorie calculator works</h2>
            <p>
              First, it estimates your basal metabolic rate (BMR), which is the energy your body uses at rest.
              Then it applies an activity multiplier to estimate total daily energy expenditure (TDEE).
            </p>
          </article>
          <article className="info-card card">
            <h2>When to use maintenance calories</h2>
            <p>
              Maintenance calories help you keep your current weight stable. They are also a good baseline before starting a cut or bulk.
            </p>
          </article>
          <article className="info-card card">
            <h2>How to use deficit and surplus targets</h2>
            <p>
              Start with a moderate deficit or surplus, track weight trends for two to three weeks, then adjust slowly rather than making huge changes.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container stack">
          <article className="faq-card card">
            <h2>FAQ</h2>
            <h3>Is this calorie calculator accurate?</h3>
            <p>It is a useful estimate for most adults, but real-world needs vary. Use it as a starting point and adjust based on progress.</p>
            <h3>What is the best calorie deficit for weight loss?</h3>
            <p>A 250 to 500 calorie daily deficit is common for sustainable weight loss, depending on your body size and training routine.</p>
            <h3>Should I eat my exact maintenance calories every day?</h3>
            <p>No. Daily intake can vary a bit. The weekly average matters more than perfection on a single day.</p>
          </article>
        </div>
      </section>
    </>
  );
}
