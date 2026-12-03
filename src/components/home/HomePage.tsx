import Image from 'next/image';
import SocialLinks from './SocialLinks';
import VisitorMap from './VisitorMap';
import SelectedPublications from './SelectedPublications';
import News from './News';
import Experience from './Experience';
import Education from './Education';
import Misc from './Misc';
import { NotebookMarkdown } from '@/components/ui/NotebookMarkdown';
import type { HomePageData, HomeSection } from '@/types/home';

function Section({ section }: { section: HomeSection }) {
  switch (section.type) {
    case 'publications':
      return <SelectedPublications publications={section.publications || []} title={section.title} />;
    case 'list':
      return <News items={section.items || []} title={section.title} />;
    case 'experience':
      return <Experience items={section.experienceItems || []} title={section.title} />;
    case 'education':
      return <Education items={section.educationItems || []} title={section.title} />;
    case 'misc':
      return <Misc items={section.miscItems || []} title={section.title} />;
    case 'markdown':
      return (
        <section className="nb-section nb-bio">
          {section.title && <h2 className="nb-h2">{section.title}</h2>}
          <NotebookMarkdown>{section.content || ''}</NotebookMarkdown>
        </section>
      );
  }
}

export default function HomePage({ data }: { data: HomePageData }) {
  const bio = data.sections.find((section) => section.type === 'markdown');
  const rest = data.sections.filter((section) => section !== bio);
  return (
    <div className="nb-wrap nb-page">
      <div id="about">
        <section className="nb-about" aria-label={bio?.title || 'About'}>
          <aside className="nb-profile">
            <figure className="nb-photo">
              <Image src={data.author.avatar} alt={`Portrait of ${data.author.name}`} width={464} height={580} priority />
            </figure>
            {!!data.researchInterests?.length && (
              <dl className="nb-interests nb-mono">
                <dt>Research interests</dt>
                {data.researchInterests.map((interest) => <dd key={interest}><span>{interest}</span></dd>)}
              </dl>
            )}
            {data.callout && <p className="nb-callout">{data.callout}</p>}
          </aside>
          <div className="nb-bio">
            {bio?.content && <NotebookMarkdown>{bio.content}</NotebookMarkdown>}
          </div>
        </section>
        <SocialLinks social={data.social} />
        {rest.length > 0 && <hr className="nb-rule" />}
        {rest.map((section) => <Section key={section.id} section={section} />)}
      </div>
      {data.visitorMap && <VisitorMap src={data.visitorMap} />}
    </div>
  );
}
