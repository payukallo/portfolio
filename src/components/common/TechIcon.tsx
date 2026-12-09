import type { IconType } from "react-icons";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode,
  FaKey,
  FaServer,
  FaLaptopCode,
} from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiMysql,
  SiVite,
  SiExpress,
  SiVercel,
  SiDbeaver,
} from "react-icons/si";

interface TechnologyIcon {
  Icon: IconType;
  color: string;
}

const technologyIcons: Record<string, TechnologyIcon> = {
  react: {
    Icon: FaReact,
    color: "#61dafb",
  },
  "node.js": {
    Icon: FaNodeJs,
    color: "#83cd29",
  },
  typescript: {
    Icon: SiTypescript,
    color: "#3178c6",
  },
  javascript: {
    Icon: SiJavascript,
    color: "#f7df1e",
  },
  mysql: {
    Icon: SiMysql,
    color: "#65b5df",
  },
  tidb: {
    Icon: FaDatabase,
    color: "#ffffff",
  },
  html: {
    Icon: FaHtml5,
    color: "#e34f26",
  },
  css: {
    Icon: FaCss3Alt,
    color: "#4da6ff",
  },
  vite: {
    Icon: SiVite,
    color: "#a78bfa",
  },
  express: {
    Icon: SiExpress,
    color: "#ffffff",
  },
  git: {
    Icon: FaGitAlt,
    color: "#f05032",
  },
  github: {
    Icon: FaGithub,
    color: "#ffffff",
  },
  vercel: {
    Icon: SiVercel,
    color: "#ffffff",
  },
  dbeaver: {
    Icon: SiDbeaver,
    color: "#d5b99b",
  },
  "vs code": {
    Icon: FaLaptopCode,
    color: "#38bdf8",
  },
  sql: {
    Icon: FaDatabase,
    color: "#64d8cb",
  },
  "database design": {
    Icon: FaDatabase,
    color: "#64d8cb",
  },
  "rest api": {
    Icon: FaServer,
    color: "#64d8cb",
  },
  jwt: {
    Icon: FaKey,
    color: "#f7df1e",
  },
};

interface TechIconProps {
  technology: string;
  size?: number;
}

export function TechIcon({ technology, size = 20 }: TechIconProps) {
  const key = technology.trim().toLowerCase();

  const { Icon, color } = technologyIcons[key] ?? {
    Icon: FaCode,
    color: "#64d8cb",
  };

  return (
    <Icon size={size} color={color} aria-hidden="true" focusable="false" />
  );
}
