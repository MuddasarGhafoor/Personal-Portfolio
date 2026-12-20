import type { Metadata } from 'next';
import { privacyContent } from '@/content/privacy';
import { siteConfig } from '@/content/site';
import Background from '@/components/Background/Background';
import Privacy from '@/components/Privacy/Privacy';

const title = `${privacyContent.title} | ${siteConfig.name}`;
const { description } = privacyContent;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy' },
  openGraph: { type: 'website', url: '/privacy', siteName: siteConfig.name, title, description },
  twitter: { card: 'summary_large_image', title, description },
};

export default function PrivacyPage() {
  return (
    <>
      <Background />
      <Privacy />
    </>
  );
}
