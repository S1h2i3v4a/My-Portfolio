import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: SiLeetcode,
  twitter: FaTwitter,
  email: FaEnvelope,
};

export default function SocialIcon({ id, className = "h-4 w-4" }) {
  const Icon = ICON_MAP[id] || FaGithub;
  return <Icon className={className} aria-hidden="true" />;
}
