import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div>
          <strong>Calorie Calculator</strong>
          <p style={{ maxWidth: 520, color: 'var(--muted)', lineHeight: 1.7 }}>
            Free calorie needs calculator for maintenance, weight loss, and lean weight gain.
          </p>
        </div>
        <div className="footer-links" aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
