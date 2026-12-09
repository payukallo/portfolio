interface SectionTitleProps {
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
}

export function SectionTitle({
  title,
  description,
  as: Heading = "h2",
  align = "left",
}: SectionTitleProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <Heading className="section-title">{title}</Heading>

      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
