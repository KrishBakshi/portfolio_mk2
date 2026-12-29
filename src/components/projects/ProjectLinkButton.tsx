import Link from "next/link";
import { FileText, Github, Globe } from "lucide-react";
import { SiGooglecolab, SiHuggingface, SiLinkedin } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { ExternalArrow } from "@/components/ui/external-arrow";
import type { ProjectLinkIcon } from "@/lib/project-links";

/** The left icon says where the link goes; the arrow on the right already says it leaves the site. */
const LINK_ICONS: Record<ProjectLinkIcon, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  huggingface: SiHuggingface,
  linkedin: SiLinkedin,
  colab: SiGooglecolab,
  github: Github,
  paper: FileText,
  website: Globe,
};

interface ProjectLinkButtonProps {
  href: string;
  label: string;
  icon: ProjectLinkIcon;
  /** Show the destination icon on the left. */
  showIcon?: boolean;
  /** Show the outbound arrow on the right. */
  showArrow?: boolean;
}

export function ProjectLinkButton({ href, label, icon, showIcon = true, showArrow = true }: ProjectLinkButtonProps) {
  const Icon = LINK_ICONS[icon];

  return (
    <Button asChild variant="outline" className="min-h-10">
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {showIcon ? <Icon aria-hidden className="mr-2 size-4" /> : null}
        {label}
        {showArrow ? <ExternalArrow className="ml-1.5" /> : null}
      </Link>
    </Button>
  );
}
