import type { ReactNode } from 'react';
import type { EditorTab, ExplorerNode, IconLink } from '../../../types/resume';
import { cx } from '../../../utils/cx';
import { Explorer } from './Explorer';
import styles from './IdeShell.module.css';

export interface IdeShellProps {
  title: string;
  solution: string;
  explorer: ExplorerNode[];
  links: IconLink[];
  tabs: EditorTab[];
  activeHref: string;
  /** Path segments shown above the document, e.g. ['Notes', 'Payment.md']. */
  breadcrumb: string[];
  status: string[];
  /** Hydrated controls for the title bar (e.g. the theme toggle), passed in from the page. */
  actions?: ReactNode;
  children: ReactNode;
}

/** IDE-like frame: title bar, solution explorer, editor tabs, document, status bar. */
export function IdeShell({
  title, solution, explorer, links, tabs, activeHref, breadcrumb, status, actions, children,
}: IdeShellProps) {
  const openTabs = tabs.some((t) => t.href === activeHref)
    ? tabs
    : [...tabs, { name: breadcrumb[breadcrumb.length - 1] ?? '', href: activeHref }];

  return (
    <div className={styles.app}>
      <a className={styles.skip} href="#doc">본문으로 건너뛰기</a>
      <header className={styles.titlebar}>
        <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
        <a className={styles.title} href="/">{title}</a>
        <span className={styles.actions}>{actions}</span>
      </header>

      <div className={styles.body}>
        <aside className={styles.side}>
          <Explorer nodes={explorer} links={links} activeHref={activeHref} solution={solution} />
        </aside>

        <div className={styles.editor}>
          <nav className={styles.tabs} aria-label="열린 문서">
            {openTabs.map((tab) => {
              const active = tab.href === activeHref;
              return (
                <a
                  key={tab.href}
                  href={tab.href}
                  className={cx(styles.tab, active && styles.tabActive)}
                  aria-current={active ? 'page' : undefined}
                >
                  {tab.name}
                </a>
              );
            })}
          </nav>
          <p className={styles.breadcrumb}>
            {[solution, ...breadcrumb].map((part, i) => (
              <span key={`${part}-${i}`}>{part}</span>
            ))}
          </p>
          <main id="doc" className={styles.doc}>
            {children}
          </main>
        </div>
      </div>

      <footer className={styles.status}>
        {status.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </footer>
    </div>
  );
}
