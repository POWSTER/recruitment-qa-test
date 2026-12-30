const isDev = process.env.NODE_ENV !== 'production';
const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  ...(isDev ? ["'unsafe-eval'"] : []),
  'https://cdn02.jotfor.ms',
  'https://cdn03.jotfor.ms',
  'https://cdn.jotfor.ms',
  'https://www.jotform.com',
].join(' ');

const csp = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: *.jotform.com *.jotfor.ms",
  "connect-src 'self' https://eu-submit.jotform.com https://upload.jotform.com https://*.jotform.com https://*.jotfor.ms",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://eu-submit.jotform.com",
].join('; ');

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
    ];
  },
};

export default nextConfig;
