import { contactEmail } from '@/content/contact';
import { privacyContent } from '@/content/privacy';
import AttractiveSectionHeader from '@/components/AttractiveSectionHeader/AttractiveSectionHeader';
import './privacy.css';

export default function Privacy() {
  const { title, description, points, updated } = privacyContent;

  return (
    <section className="privacy">
      <AttractiveSectionHeader title={title} description={description} isPageTitle />

      <div className="privacy-list">
        {points.map(point => (
          <div key={point.title} className="privacy-point">
            <span className="privacy-icon"><i className={point.icon} aria-hidden="true"></i></span>
            <div>
              <h2>{point.title}</h2>
              <p>
                {point.text}
                {point.withEmail && <> <a href={`mailto:${contactEmail}`}>{contactEmail}</a></>}
              </p>
            </div>
          </div>
        ))}
        <p className="privacy-updated">Last updated: {updated}</p>
      </div>
    </section>
  );
}
