export function SkillGroup({ category, items }) {
  const count = String(items.length).padStart(2, '0');

  return (
    <div className="skill-group">
      <div className="skill-group__header">
        <h3 className="skill-group__title">{category}</h3>
        <span className="skill-group__count">{count}</span>
      </div>
      <ul className="skill-group__list">
        {items.map((item) => (
          <li key={item} className="skill-pill">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
