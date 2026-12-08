import { SectionHeader } from '../components/SectionHeader';
import { TimelineItem } from '../components/TimelineItem';
import { portfolioData } from '../data/portfolioData';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <SectionHeader
          index="04"
          title="Achievements"
          headingId="achievements-heading"
        />

        <ul className="timeline-list">
          {portfolioData.achievements.map((item) => (
            <TimelineItem
              key={item.title}
              index={item.index}
              title={item.title}
              meta={item.category}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
