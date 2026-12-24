import type { Metadata } from 'next';

// page.tsx is a client component and cannot export metadata, so it lives here.
const url = 'https://betterliloan.org/services/health';
const title = 'Health Services | BetterLiloan.org';
const description =
  'Access health services in Liloan, Cebu including medical consultations, vaccinations, maternal care, immunizations, and health programs from LGU Liloan.';
const image = 'https://betterliloan.org/assets/images/banners/opengraph.png';

export const metadata: Metadata = {
  title: 'Health Services',
  description,
  keywords: [
    'health services Liloan',
    'medical consultation',
    'vaccination',
    'immunization',
    'maternal care',
    'health center',
    'rural health unit',
    'Liloan Cebu',
    'public health',
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url,
    siteName: 'BetterLiloan.org',
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, type: 'image/png' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function HealthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
