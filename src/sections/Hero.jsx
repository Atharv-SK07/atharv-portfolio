import { ArrowDownRight, Mail } from 'lucide-react';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { name, title, university, introduction } = portfolioData.brand;

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__inner">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-item">{title}</span>
            <span className="hero__dot" aria-hidden="true">
              ·
            </span>
            <span className="hero__eyebrow-item">{university}</span>
          </p>

          <h1 className="hero__title">{name}</h1>

          <p className="hero__intro">{introduction}</p>

          <div className="hero__actions">
            <Button href="#projects" variant="primary" icon={ArrowDownRight}>
              View Projects
            </Button>
            <Button href="#contact" variant="ghost" icon={Mail}>
              Contact
            </Button>
          </div>
        </div>

        <aside className="hero__aside" aria-label="Portfolio overview">
          <div className="hero__panel">
            <span className="hero__panel-label">Overview</span>
            <dl className="hero__panel-list">
              <div className="hero__panel-row">
                <dt>Status</dt>
                <dd>{title}</dd>
              </div>
              <div className="hero__panel-row">
                <dt>Institution</dt>
                <dd>{university}</dd>
              </div>
              <div className="hero__panel-row">
                <dt>Sections</dt>
                <dd className="hero__panel-sections">
                  <a href="#projects" className="hero__panel-link">
                    03 Projects
                  </a>
                  <span className="hero__panel-sep" aria-hidden="true">
                    ·
                  </span>
                  <a href="#achievements" className="hero__panel-link">
                    03 Achievements
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
