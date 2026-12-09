import { TechIcon } from "./TechIcon";

interface TechBadgeProps {
  technology: string;
  showIcon?: boolean;
}

export function TechBadge({ technology, showIcon = true }: TechBadgeProps) {
  return (
    <span className="tech-badge">
      {showIcon && <TechIcon technology={technology} />}

      <span>{technology}</span>
    </span>
  );
}
