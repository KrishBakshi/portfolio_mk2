export const PROJECT_DISPLAY_MAX_CHARS = 80;

export interface ProjectFrontmatter {
    title: string;
    slug: string;
    description: string;
    /** One-line overview for list rows (max PROJECT_DISPLAY_MAX_CHARS). Falls back to description. */
    display?: string;
    image?: string;
    videoPreview?: string;
    /** "contain" shows the whole frame with bars; use it for clips that aren't 16:9. Default "cover". */
    videoFit?: "cover" | "contain";
    /** Keep hard pixel edges when a tiny clip (e.g. 48x48) is scaled up. */
    videoPixelated?: boolean;
    link: string;
    github?: string;
    /** Paper URL (e.g. arXiv abstract page); adds a "Paper" button on the project page. */
    paper?: string;
    technologies: string[];
    domains?: string[];
    isWorking?: boolean;
    id?: number;
}

export interface Project {
    slug: string;
    frontmatter: ProjectFrontmatter;
    content: string;
}

export interface ProjectPreview {
    slug: string;
    frontmatter: ProjectFrontmatter;
}
