import { GithubIcon, LinkedinIcon } from '../../../components/Icons';
import type { ExplorerNode, FileIcon, IconLink, LinkIcon } from '../../../types/resume';
import { cx } from '../../../utils/cx';
import styles from './Explorer.module.css';

export interface ExplorerProps {
  nodes: ExplorerNode[];
  links: IconLink[];
  activeHref: string;
  solution: string;
}

const glyph: Record<FileIcon, string> = { md: 'M↓', folder: '▾' };
const linkIcon: Record<LinkIcon, typeof GithubIcon> = { github: GithubIcon, linkedin: LinkedinIcon };

function Node({ node, activeHref }: { node: ExplorerNode; activeHref: string }) {
  if (node.children) {
    return (
      <li className={styles.folder}>
        <span className={styles.folderName}>
          <span className={styles.glyph} aria-hidden="true">{glyph.folder}</span>
          {node.name}
        </span>
        <ul className={styles.list}>
          {node.children.map((child) => (
            <Node key={child.name} node={child} activeHref={activeHref} />
          ))}
        </ul>
      </li>
    );
  }
  const active = node.href === activeHref;
  return (
    <li>
      <a className={cx(styles.file, active && styles.active)} href={node.href} aria-current={active ? 'page' : undefined}>
        <span className={cx(styles.glyph, styles[node.icon])} aria-hidden="true">{glyph[node.icon]}</span>
        {node.name}
      </a>
    </li>
  );
}

/** Solution-explorer style site navigation with profile links as icons. Plain links, no JS. */
export function Explorer({ nodes, links, activeHref, solution }: ExplorerProps) {
  return (
    <nav className={styles.explorer} aria-label="사이트 탐색">
      <p className={styles.header}>솔루션 탐색기</p>
      <p className={styles.solution}>{solution}</p>
      <ul className={styles.list}>
        {nodes.map((node) => (
          <Node key={node.name} node={node} activeHref={activeHref} />
        ))}
      </ul>
      {links.length > 0 && (
        <div className={styles.links}>
          <p className={styles.linksTitle}>Links</p>
          <ul className={styles.iconList}>
            {links.map((link) => {
              const Icon = linkIcon[link.icon];
              return (
                <li key={link.href}>
                  <a
                    className={styles.iconLink}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <Icon className={styles.icon} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
