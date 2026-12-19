'use client';

import { memo, useEffect, useRef, useState } from 'react';
import { contactDetails, contactIntro, socialLinks } from '@/lib/data';
import ContactChat from './ContactChat';
import './contact.css';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      /* the browser does not allow it, the address next to the button still works */
    }
  };

  return (
    <button type="button" className="copy-button" title="Copy" onClick={copy}>
      <i className={copied ? 'fas fa-check' : 'far fa-copy'} aria-hidden="true"></i>
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

function Contact() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );

    gridRef.current?.querySelectorAll('.animate-on-scroll').forEach(part => observer.observe(part));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section contact-section">
      <div ref={gridRef} className="contact-grid">
        <div className="contact-info animate-on-scroll animate-left-right">
          <h3 className="contact-title">{contactIntro.title}</h3>
          <p className="contact-text">{contactIntro.text}</p>

          <ul className="contact-details">
            {contactDetails.map(detail => (
              <li key={detail.label} className="contact-detail">
                <span className="detail-icon"><i className={detail.icon} aria-hidden="true"></i></span>
                <span className="detail-text">
                  <span className="detail-label">{detail.label}</span>
                  {detail.link
                    ? <a className="detail-value" href={detail.link}>{detail.value}</a>
                    : <span className="detail-value">{detail.value}</span>}
                </span>
                {detail.canCopy && <CopyButton text={detail.value} />}
              </li>
            ))}
          </ul>

          <div className="social-row">
            {socialLinks.map(social => (
              <a key={social.name} href={social.url} className="social-icon-item" target="_blank" rel="noopener noreferrer">
                <i className={social.icon} aria-hidden="true"></i>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-chat animate-on-scroll animate-right-left">
          <ContactChat />
        </div>
      </div>
    </div>
  );
}

/* the page re-renders on every mouse move, this section does not need to */
export default memo(Contact);
