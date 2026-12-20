import { aboutHeader } from '@/content/about';
import { skillsHeader } from '@/content/skills';
import { servicesHeader } from '@/content/services';
import { experienceHeader } from '@/content/experience';
import { projectsHeader } from '@/content/projects';
import { contactHeader } from '@/content/contact';
import Background from '@/components/Background/Background';
import Home from '@/components/Home/Home';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Services from '@/components/Services/Services';
import Experience from '@/components/Experience/Experience';
import Projects from '@/components/Projects/Projects';
import Contact from '@/components/Contact/Contact';
import AttractiveSectionHeader from '@/components/AttractiveSectionHeader/AttractiveSectionHeader';

/* in the order of the page */
const sections = [
  { id: 'about', header: aboutHeader, Section: About },
  { id: 'skills', header: skillsHeader, Section: Skills },
  { id: 'services', header: servicesHeader, Section: Services },
  { id: 'experience', header: experienceHeader, Section: Experience },
  { id: 'projects', header: projectsHeader, Section: Projects },
  { id: 'contact', header: contactHeader, Section: Contact },
];

export default function HomePage() {
  return (
    <div>
      <Background />

      <section id="home">
        <Home />
      </section>

      {sections.map(({ id, header, Section }) => (
        <section key={id} id={id}>
          <AttractiveSectionHeader title={header.title} description={header.description} />
          <Section />
        </section>
      ))}
    </div>
  );
}
