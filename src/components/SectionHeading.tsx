type SectionHeadingProps = {
  number: string;
  title: string;
  id: string;
  eyebrow?: string;
};

export function SectionHeading({ number, title, id, eyebrow }: SectionHeadingProps) {
  return (
    <header className="section-heading" data-reveal>
      <div className="section-heading__meta">
        <span>{number}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        <span>{eyebrow ?? title}</span>
      </div>
      <h2 id={id}>{title}</h2>
    </header>
  );
}
