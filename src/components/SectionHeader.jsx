export function SectionHeader({ index, title, subtitle, headingId }) {
  return (
    <header className="section-header">
      <span className="section-index">{index}</span>
      <div>
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}
