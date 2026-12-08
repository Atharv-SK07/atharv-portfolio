import { ArrowDownRight, Mail } from 'lucide-react';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { name, title, university, introduction } = portfolioData.brand;

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <p className="hero__eyebrow">
          <span>{title}</span>
          <span className="hero__dot" aria-hidden="true">
            /
          </span>
          <span>{university}</span>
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
    </section>
  );
}
