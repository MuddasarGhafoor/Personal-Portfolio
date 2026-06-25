import { useState, useEffect } from 'react';
import { homeContent, socialLinks, cvConfig } from '@/lib/data';
import './home.css';

export default function Home() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = homeContent.titles;

  const handleCVAction = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (cvConfig.openInNewTab) {
      window.open(cvConfig.filePath, '_blank');
    } else {
      const link = document.createElement('a');
      link.href = cvConfig.filePath;
      link.download = cvConfig.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText.length === 1) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText.length === currentTitle.length) {
          setIsDeleting(true);
        }
      }, 200);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const homeContainer = document.querySelector('.home-container');
    if (homeContainer) observer.observe(homeContainer);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section">

      <div className="home-container animate-on-scroll animate-scale-fade">
        <div className="home-content">
          <div className="identity">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">{homeContent.sinceYear}</span>
            </div>

            <h1 className="name">
              <span className="name-bold">MUDDASAR</span>
              <span className="name-light">ALI GHAFOOR</span>
              <div className="name-outline-container">
                <span className="name-outline">
                  {displayText}
                  <span className="typing-cursor">|</span>
                </span>
              </div>
            </h1>

            <div className="location">
              <span className="location-dot"></span>
              <span>{homeContent.openToWorkText}</span>
            </div>
          </div>

          <div className="statement">
            <div className="cta-group">
              <a
                href={cvConfig.filePath}
                className="cta-primary"
                onClick={handleCVAction}
                {...(cvConfig.openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : { download: cvConfig.fileName })}
              >
                <span>{cvConfig.buttonText}</span>
                <span className="cta-arrow"><i className="fas fa-arrow-right"></i></span>
              </a>
              <div className="cta-line"></div>
            </div>

            <p className="quote">
              {homeContent.quote}
              <br />
              {homeContent.iquote} <span className="quote-accent">{homeContent.quoteAccent}</span>
              <br />
              {homeContent.quotelast}
            </p>

          </div>
        </div>

        <div className="bottom-bar">
          <div className="social">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} className="social-link" target="_blank" rel="noopener noreferrer">
                {social.name.toUpperCase()}
              </a>
            ))}
          </div>
          <div className="scroll">
            <span className="scroll-text">SCROLL</span>
            <span className="scroll-line"></span>
          </div>
        </div>
      </div>
    </div>
  );
}