import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="monogram monogram--sm" aria-hidden="true">
            {portfolioData.brand.initials}
          </span>
          <span className="footer__name">{portfolioData.brand.name}</span>
        </div>

        <a href="#top" className="footer__top-link">
          <span>Back to top</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
