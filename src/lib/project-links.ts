export type ProjectLinkKind = "demo" | "repository" | "write-up" | "model" | "notebook";

/** Where a link goes; ProjectLinkButton maps each one to its icon. */
export type ProjectLinkIcon = "huggingface" | "linkedin" | "colab" | "github" | "paper" | "website";

export interface ProjectLinkInfo {
  href: string;
  label: string;
  kind: ProjectLinkKind;
  icon: ProjectLinkIcon;
}

function normalizeUrl(url?: string) {
  return url?.replace(/\/+$/, "");
}

export function getProjectPrimaryLink(
  link?: string,
  github?: string
): ProjectLinkInfo | null {
  if (!link || normalizeUrl(link) === normalizeUrl(github)) return null;

  try {
    const { hostname, pathname } = new URL(link);
    const host = hostname.replace(/^www\./, "");

    if (host === "github.com") {
      return { href: link, label: "Repository", kind: "repository", icon: "github" };
    }
    if (host.includes("linkedin.com")) {
      return { href: link, label: "Write-up", kind: "write-up", icon: "linkedin" };
    }
    if (host.includes("huggingface.co")) {
      // Spaces are running apps, not models.
      if (pathname.startsWith("/spaces/")) {
        return { href: link, label: "Demo", kind: "demo", icon: "huggingface" };
      }
      return { href: link, label: "Model", kind: "model", icon: "huggingface" };
    }
    if (host.includes("colab.research.google.com")) {
      return { href: link, label: "Notebook", kind: "notebook", icon: "colab" };
    }
  } catch {
    return null;
  }

  return { href: link, label: "Demo", kind: "demo", icon: "website" };
}
