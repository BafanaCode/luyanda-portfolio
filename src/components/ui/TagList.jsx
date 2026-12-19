export default function TagList({ items, label }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tag mono">{item}</li>
      ))}
    </ul>
  );
}
