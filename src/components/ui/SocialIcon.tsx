import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import type { SocialLink } from "../../data/profile";

const icons = { github: FaGithub, linkedin: FaLinkedin, x: FaXTwitter, email: MdEmail };

const SocialIcon = ({ icon, className }: { icon: SocialLink["icon"]; className?: string }) => {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden="true" />;
};

export default SocialIcon;
