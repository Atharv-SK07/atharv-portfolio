import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { portfolioData } from '../data/portfolioData';

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          index="03"
          title="Featured Projects"
          headingId="projects-heading"
        />

        <div className="projects__grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard
              key={project.title}
              index={project.index}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
