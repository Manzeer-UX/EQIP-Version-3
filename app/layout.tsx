import type { Metadata, Viewport } from 'next';
import './styles/site.css';
import './styles/v2.css';

const description =
  'EQIP is the quality intelligence platform that automatically tests your systems and workflows, and turns every test into lasting, verified knowledge of how your organisation really works.';

export const metadata: Metadata = {
  title: 'EQIP | Know what your systems know',
  description,
  applicationName: 'EQIP',
  openGraph: {
    title: 'EQIP | Know what your systems know',
    description: 'Your business is written in software. EQIP tests it, maps it and turns it into a living, verified ontology: the foundation for AI you can trust, control and afford.',
    siteName: 'EQIP',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: { card: 'summary' },
};

export const viewport: Viewport = { themeColor: '#070A12' };

// Font-variable classes come from site.css (Space Grotesk, Inter, Geist Mono — same files as v1).
const FONT_CLASSES = 'JDLIAq_variable -KQRRa_variable nw7kYW_variable';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={FONT_CLASSES} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/assets/media/07a39a8a4660cc7c-s.p.1v5bejj26fx9h.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/media/07c7676b89ed2778-s.p.45535valc9rzk.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/media/237858b39a32779d-s.p.1ii7211jqpzi_.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/eqip-logo.png" as="image" />
        {/* Enables the JS-only animation states before first paint (as in v1). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
