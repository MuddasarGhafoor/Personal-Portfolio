import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/data';
import PaintMessage from '@/components/PaintMessage/PaintMessage';

export const metadata: Metadata = {
  title: `Page not found | ${siteConfig.name}`,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PaintMessage
      word="404"
      title="This page got painted over"
      text="It doesn't exist, or it has moved to a new address."
    >
      <Link href="/">Back to home <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
      <Link href="/#projects"><i className="fas fa-rocket" aria-hidden="true"></i>See my projects</Link>
    </PaintMessage>
  );
}
