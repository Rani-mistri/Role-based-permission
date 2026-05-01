
import type { Metadata } from 'next';

const siteName = ' anime watching app ';
const siteUrl = 'https://anime-watching';
const defaultDescription = 'you can watch anime from anywhere';

interface GenerateMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  image?: string;
  type?: 'website' | 'article';
}

export function generateMetadata({
  title,
  description = defaultDescription,
  path = '',
  noIndex = false,
  image = '/assets/images/logo.webp',
  type = 'website',
}: GenerateMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const url = `${siteUrl}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      siteName,
      title: fullTitle,
      description,
      url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    verification: {
      // Add verification codes if needed
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
  };
}

// Predefined metadata for common pages
export const pageMetadata = {
  dashboard: generateMetadata({
    title: 'Dashboard',
    description: 'View comprehensive analytics, KPIs, and metrics for your gaming CRM. Track customer acquisition, conversions, and engagement.',
    path: '/dashboard',
  }),
  register: generateMetadata({
    title: 'register',
    description: 'View comprehensive analytics, KPIs, and metrics for your gaming CRM. Track customer acquisition, conversions, and engagement.',
    path: '/register',
  }),
  login: generateMetadata({
    title: 'login',
    description: 'View comprehensive analytics, KPIs, and metrics for your gaming CRM. Track customer acquisition, conversions, and engagement.',
    path: '/login',
  }),
 
};

