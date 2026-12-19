import Reveal from './Reveal.jsx';

export default function SectionHeading({ label, title, id }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 className="section-title" id={id}>{title}</h2>
    </Reveal>
  );
}
