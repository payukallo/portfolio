import type { IconType } from "react-icons";

import {
  FaDesktop,
  FaServer,
  FaDatabase,
  FaTools,
  FaCode,
} from "react-icons/fa";

import type { SkillGroup } from "../../types/skill";
import { TechBadge } from "../common/TechBadge";

const groupIcons: Record<string, IconType> = {
  frontend: FaDesktop,
  backend: FaServer,
  database: FaDatabase,
  tools: FaTools,
};

interface SkillCardProps {
  group: SkillGroup;
  revealDelay?: number;
  index?: number;
}

export function SkillCard({
  group,
  revealDelay = 0,
  index = 0,
}: SkillCardProps) {
  const Icon = groupIcons[group.id] ?? FaCode;

  return (
    <article
      className="skill-card bento-card"
      data-reveal="up"
      data-bento-motion={
        ["mask", "right", "scale", "blur", "left", "up"][index % 6]
      }
      data-reveal-delay={revealDelay}
    >
      <header className="skill-card-header">
        <div className="skill-card-icon">
          <Icon size={24} aria-hidden="true" focusable="false" />
        </div>

        <h3 className="skill-card-title">{group.title}</h3>
      </header>

      <div
        className="tech-list skill-technologies"
        role="group"
        aria-label={`${group.title} technologies`}
      >
        {group.technologies.map((technology) => (
          <TechBadge key={technology} technology={technology} />
        ))}
      </div>
    </article>
  );
}
