import { sectionHeaders } from '@/lib/data';
import Background from '@/components/Background/Background';
import Home from '@/components/Home/Home';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Services from '@/components/Services/Services';
import Experience from '@/components/Experience/Experience';
import Projects from '@/components/Projects/Projects';
import Contact from '@/components/Contact/Contact';
import AttractiveSectionHeader from '@/components/AttractiveSectionHeader/AttractiveSectionHeader';

const componentMap = {
  about: About,
  skills: Skills,
  services: Services,
  experience: Experience,
  projects: Projects,
  contact: Contact,
};

export default function HomePage() {
  return (
    <div>
      <Background />

      <section id="home">
        <Home />
      </section>

      {sectionHeaders.map((header) => {
        const Component = componentMap[header.id as keyof typeof componentMap];
        return (
          <section key={header.id} id={header.id}>
            <AttractiveSectionHeader
              title={header.title}
              subtitle={header.subtitle}
              description={header.description}
              variant={header.variant}
            />
            <Component />
          </section>
        );
      })}
    </div>
  );
}
