import type { Metadata } from 'next';
import Link from 'next/link';
import { notFoundContent } from '@/content/error-pages';
import { siteConfig } from '@/content/site';
import PaintMessage from '@/components/PaintMessage/PaintMessage';

export const metadata: Metadata = {
  title: `${notFoundContent.tabTitle} | ${siteConfig.name}`,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PaintMessage
      word="404"
      title={notFoundContent.title}
      text={notFoundContent.text}
    >
      <Link href="/">{notFoundContent.homeButton} <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
      <Link href="/#projects"><i className="fas fa-rocket" aria-hidden="true"></i>{notFoundContent.projectsButton}</Link>
    </PaintMessage>
  );
}
