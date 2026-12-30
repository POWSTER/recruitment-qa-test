import Link from 'next/link';

export const metadata = { title: 'Terms & Conditions and Privacy Policy' };

export default function TermsPage() {
  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '64px 24px' }}>
      <Link href="/" aria-label="Back to the form" style={{ color: '#fff' }}>
        ← Back
      </Link>
      <h1 style={{ marginTop: 24 }}>Terms &amp; Conditions and Privacy Policy</h1>
      <p>
        [Placeholder: the real terms and privacy policy are client material and are not part of this QA
        exercise.]
      </p>
    </main>
  );
}
