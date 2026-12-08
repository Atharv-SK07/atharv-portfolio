export function SkillGroup({ category, items }) {
  return (
    <div className="skill-group">
      <h3 className="skill-group__title">{category}</h3>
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
