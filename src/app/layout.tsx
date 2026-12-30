import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Stranger Things Clubhouse: QA Exercise',
  description: 'Take-home QA exercise form. Not a real campaign site.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
