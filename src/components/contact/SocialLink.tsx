import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
};

type SocialPlatform = keyof typeof socialIcons;

interface SocialLinkProps {
  platform: SocialPlatform;
  href: string;
  label: string;
}

export function SocialLink({ platform, href, label }: SocialLinkProps) {
  const Icon = socialIcons[platform];
  const isEmail = platform === "email";

  return (
    <a
      className="social-link"
      href={href}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
    >
      <Icon size={20} aria-hidden="true" focusable="false" />

      <span>{label}</span>
    </a>
  );
}
