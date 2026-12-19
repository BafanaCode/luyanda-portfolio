import SectionHeading from '../ui/SectionHeading.jsx';

/** Standard section shell: landmark, container, heading. */
export default function Section({ id, label, title, className = '', children }) {
  return (
    <section id={id} className={`section ${className}`.trim()} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading label={label} title={title} id={`${id}-title`} />
        {children}
      </div>
    </section>
  );
}
