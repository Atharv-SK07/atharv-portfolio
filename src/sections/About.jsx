import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { title, university, introduction } = portfolioData.brand;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          index="01"
          title="About"
          headingId="about-heading"
        />

        <div className="about__grid">
          <p className="about__lead">{introduction}</p>
          <div className="about__meta-card">
            <dl className="about__details">
              <div className="about__detail-row">
                <dt>Role</dt>
                <dd>{title}</dd>
              </div>
              <div className="about__detail-row">
                <dt>University</dt>
                <dd>{university}</dd>
              </div>
              <div className="about__detail-row">
                <dt>Focus</dt>
                <dd>Software development, AI &amp; emerging technologies</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
