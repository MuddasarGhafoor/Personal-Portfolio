'use client';

import { contactEmail } from '@/content/contact';
import { errorContent } from '@/content/error-pages';
import { siteConfig } from '@/content/site';
import { playpenSans } from '@/lib/font';
import PaintMessage from '@/components/PaintMessage/PaintMessage';
import './icons/icons.css';
import './globals.css';

/* only when the frame around all pages breaks too, so it can't use the dock or the saved theme */
export default function GlobalError() {
  return (
    <html lang="en" className={playpenSans.variable}>
      <body className="dark theme-ocean">
        <title>{`${errorContent.title} | ${siteConfig.name}`}</title>
        <main>
          <PaintMessage
            word="Oops"
            title={errorContent.title}
            text={errorContent.text}
          >
            <button type="button" onClick={() => window.location.reload()}>
              <i className="fas fa-rotate-left" aria-hidden="true"></i>{errorContent.retryButton}
            </button>
            <a href={`mailto:${contactEmail}`}><i className="fas fa-envelope" aria-hidden="true"></i>{errorContent.emailButton}</a>
          </PaintMessage>
        </main>
      </body>
    </html>
  );
}
