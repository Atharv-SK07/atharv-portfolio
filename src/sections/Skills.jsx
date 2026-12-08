import { SectionHeader } from '../components/SectionHeader';
import { SkillGroup } from '../components/SkillGroup';
import { portfolioData } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          index="02"
          title="Technical Skills"
          headingId="skills-heading"
        />

        <div className="skills__grid">
          {portfolioData.skillGroups.map((group) => (
            <SkillGroup
              key={group.category}
              category={group.category}
              items={group.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
