import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Globe, Mail } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { email, github, linkedin } = portfolioData.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          index="06"
          title="Contact"
          headingId="contact-heading"
        />

        <div className="contact__grid">
          <div className="contact__copy">
            <p className="contact__lead">
              Open to connecting about software development, hackathons, and
              learning opportunities.
            </p>
            <div className="contact__email-row">
              <a href={`mailto:${email}`} className="contact__email-link">
                <Mail size={16} aria-hidden="true" />
                <span>{email}</span>
              </a>
              <button
                type="button"
                className="contact__copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <ul className="contact__links">
            <li>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-card"
              >
                <span className="contact__social-left">
                  <Code2 size={18} aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-card"
              >
                <span className="contact__social-left">
                  <Globe size={18} aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
