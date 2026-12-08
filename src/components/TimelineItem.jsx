export function TimelineItem({ index, title, meta }) {
  return (
    <li className="timeline-item">
      <span className="timeline-item__index">{index}</span>
      <div className="timeline-item__body">
        <h3 className="timeline-item__title">{title}</h3>
        {meta && <p className="timeline-item__meta">{meta}</p>}
      </div>
    </li>
  );
}
