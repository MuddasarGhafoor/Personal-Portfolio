'use client';

import { contactEmail, siteConfig } from '@/lib/data';
import PaintMessage from '@/components/PaintMessage/PaintMessage';
import './icons/icons.css';
import './globals.css';

/* only when the frame around all pages breaks too, so it can't use the dock or the saved theme */
export default function GlobalError() {
  return (
    <html lang="en">
      <body className="dark theme-ocean">
        <title>{`Something went wrong | ${siteConfig.name}`}</title>
        <main>
          <PaintMessage
            word="Oops"
            title="Something went wrong"
            text="That's on my side, not yours. Trying again often helps."
          >
            <button type="button" onClick={() => window.location.reload()}>
              <i className="fas fa-rotate-left" aria-hidden="true"></i>Try again
            </button>
            <a href={`mailto:${contactEmail}`}><i className="fas fa-envelope" aria-hidden="true"></i>Email me</a>
          </PaintMessage>
        </main>
      </body>
    </html>
  );
}
