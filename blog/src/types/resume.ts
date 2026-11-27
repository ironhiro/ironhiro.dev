import type { ReactNode } from 'react';

/** Address kept in two parts so it never appears whole in the HTML. */
export interface EmailParts {
  user: string;
  domain: string;
}

export type FileIcon = 'md' | 'folder';

export type LinkIcon = 'github' | 'linkedin';

/** External profile shown as an icon button in the explorer. */
export interface IconLink {
  label: string;
  href: string;
  icon: LinkIcon;
}

/** One file in the solution explorer; folders carry children instead of an href. */
export interface ExplorerNode {
  name: string;
  icon: FileIcon;
  href?: string;
  children?: ExplorerNode[];
}

/** An editor tab. `href` doubles as the identity used to mark the active tab. */
export interface EditorTab {
  name: string;
  href: string;
}

export interface SkillRow {
  label: string;
  items: string;
}

/** A sentence describing what was done, optionally followed by its result. */
export interface WorkPoint {
  text: ReactNode;
  result?: ReactNode;
}

export interface NoteLink {
  label: string;
  href: string;
}

export interface WorkItem {
  title: string;
  period?: string;
  tech?: string;
  collab?: string;
  points: WorkPoint[];
  /** Link to a deeper note about this item. */
  note?: NoteLink;
  /** Optional diagram rendered under the points. */
  figure?: ReactNode;
}

export interface Job {
  id: string;
  company: string;
  role: string;
  period: string;
  meta: string;
  about: string;
  /** One-line highlight used on the README overview. */
  highlight: string;
  items: WorkItem[];
}

export interface Shot {
  src: string;
  alt: string;
  /** Narrow shots (phones) sit next to the wide one. */
  narrow?: boolean;
}

export interface SideProject {
  id: string;
  name: string;
  period: string;
  links: NoteLink[];
  summary: string;
  tech: string;
  points: WorkPoint[];
  shots?: Shot[];
  note?: NoteLink;
}

export interface InfoRow {
  label: string;
  value: ReactNode;
  meta?: string;
}

export interface NoteMeta {
  slug: string;
  file: string;
  title: string;
  summary: string;
}
