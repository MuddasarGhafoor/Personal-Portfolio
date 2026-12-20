'use client';

import { contactEmail } from '@/content/contact';
import { errorContent } from '@/content/error-pages';
import { siteConfig } from '@/content/site';
import PaintMessage from '@/components/PaintMessage/PaintMessage';

/* shown instead of the page when something in it breaks, the dock and the theme button stay */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <>
      <title>{`${errorContent.title} | ${siteConfig.name}`}</title>
      <PaintMessage
        word="Oops"
        title={errorContent.title}
        text={errorContent.text}
      >
        <button type="button" onClick={retry}>
          <i className="fas fa-rotate-left" aria-hidden="true"></i>{errorContent.retryButton}
        </button>
        <a href={`mailto:${contactEmail}`}><i className="fas fa-envelope" aria-hidden="true"></i>{errorContent.emailButton}</a>
      </PaintMessage>
    </>
  );
}
