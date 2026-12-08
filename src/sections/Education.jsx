import { SectionHeader } from '../components/SectionHeader';
import { TimelineItem } from '../components/TimelineItem';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          index="05"
          title="Education"
          headingId="education-heading"
        />

        <ul className="timeline-list">
          {portfolioData.education.map((item) => (
            <TimelineItem
              key={item.title}
              index={item.index}
              title={item.title}
              meta={item.organization}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
