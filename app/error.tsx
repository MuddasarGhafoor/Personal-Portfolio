'use client';

import { contactEmail, siteConfig } from '@/lib/data';
import PaintMessage from '@/components/PaintMessage/PaintMessage';

/* shown instead of the page when something in it breaks, the dock and the theme button stay */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <>
      <title>{`Something went wrong | ${siteConfig.name}`}</title>
      <PaintMessage
        word="Oops"
        title="Something went wrong"
        text="That's on my side, not yours. Trying again often helps."
      >
        <button type="button" onClick={retry}>
          <i className="fas fa-rotate-left" aria-hidden="true"></i>Try again
        </button>
        <a href={`mailto:${contactEmail}`}><i className="fas fa-envelope" aria-hidden="true"></i>Email me</a>
      </PaintMessage>
    </>
  );
}
