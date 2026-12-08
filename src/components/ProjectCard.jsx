import { FolderGit2 } from 'lucide-react';

export function ProjectCard({ index, title, description }) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <span className="project-card__index">{index}</span>
        <FolderGit2
          size={18}
          className="project-card__icon"
          aria-hidden="true"
        />
      </div>
      <div className="project-card__content">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>
      </div>
    </article>
  );
}
