import type { ReactNode } from 'react';
import type { InfoRow, Job, NoteMeta, SideProject, SkillRow, WorkItem, WorkPoint } from '../../../types/resume';
import styles from './Doc.module.css';

interface HeadingProps {
  id?: string;
  children: ReactNode;
}

/** Headings carry a faint markdown marker so the page reads like a rendered .md file. */
export function H1({ id, children, cursor }: HeadingProps & { cursor?: boolean }) {
  return (
    <h1 id={id} className={styles.h1}>
      <span className={styles.mark} aria-hidden="true"># </span>{children}
      {cursor && <span className={styles.cursor} aria-hidden="true" />}
    </h1>
  );
}
export function H2({ id, children }: HeadingProps) {
  return <h2 id={id} className={styles.h2}><span className={styles.mark} aria-hidden="true">## </span>{children}</h2>;
}
export function H3({ id, children }: HeadingProps) {
  return <h3 id={id} className={styles.h3}><span className={styles.mark} aria-hidden="true">### </span>{children}</h3>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className={styles.lead}>{children}</p>;
}

export function Points({ points }: { points: WorkPoint[] }) {
  return (
    <ul className={styles.points}>
      {points.map((p, i) => (
        <li key={i}>
          {p.text}
          {p.result && (
            <span className={styles.result}>
              <span className={styles.arrow} aria-hidden="true">→ </span>
              <span className={styles.srOnly}>결과: </span>
              {p.result}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function TechLines({ tech, collab }: { tech?: string; collab?: string }) {
  if (!tech && !collab) return null;
  return (
    <dl className={styles.tech}>
      {tech && (<><dt>기술</dt><dd>{tech}</dd></>)}
      {collab && (<><dt>협업</dt><dd>{collab}</dd></>)}
    </dl>
  );
}

export function NoteRef({ label, href }: { label: string; href: string }) {
  return (
    <p className={styles.noteRef}>
      <a href={href}>상세 노트: {label} →</a>
    </p>
  );
}

export function WorkItemView({ item, index }: { item: WorkItem; index?: number }) {
  return (
    <section className={styles.item}>
      <H3>
        {index !== undefined && `${index + 1}. `}{item.title}
        {item.period && <span className={styles.period}>{item.period}</span>}
      </H3>
      <TechLines tech={item.tech} collab={item.collab} />
      <Points points={item.points} />
      {item.figure}
      {item.note && <NoteRef {...item.note} />}
    </section>
  );
}

export function JobView({ job }: { job: Job }) {
  return (
    <section className={styles.job} aria-labelledby={job.id}>
      <H2 id={job.id}>{job.company}</H2>
      <p className={styles.jobMeta}>
        <span>{job.role}</span>
        <span>{job.period}</span>
        <span>{job.meta}</span>
      </p>
      <p className={styles.muted}>{job.about}</p>
      {job.items.map((item, i) => (
        <WorkItemView key={item.title} item={item} index={job.items.length > 1 ? i : undefined} />
      ))}
    </section>
  );
}

export function ProjectView({ project }: { project: SideProject }) {
  return (
    <section className={styles.job} aria-labelledby={project.id}>
      <H2 id={project.id}>{project.name}</H2>
      <p className={styles.jobMeta}>
        <span>{project.period}</span>
        {project.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
        ))}
      </p>
      <p className={styles.muted}>{project.summary}</p>
      <TechLines tech={project.tech} />
      <Points points={project.points} />
      {project.shots && (
        <div className={styles.shots}>
          {project.shots.map((s) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className={s.narrow ? styles.narrow : styles.wide}
            />
          ))}
        </div>
      )}
      {project.note && <NoteRef {...project.note} />}
    </section>
  );
}

export function InfoTable({ rows }: { rows: InfoRow[] }) {
  return (
    <dl className={styles.info}>
      {rows.map((r) => (
        <div key={r.label} className={styles.infoRow}>
          <dt>{r.label}</dt>
          <dd>{r.value}{r.meta && <span className={styles.period}>{r.meta}</span>}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SkillTable({ rows }: { rows: SkillRow[] }) {
  return <InfoTable rows={rows.map((r) => ({ label: r.label, value: r.items }))} />;
}

export function NoteList({ notes, hrefOf }: { notes: NoteMeta[]; hrefOf: (slug: string) => string }) {
  return (
    <ul className={styles.noteList}>
      {notes.map((n) => (
        <li key={n.slug}>
          <a href={hrefOf(n.slug)}>
            <span className={styles.file}>{n.file}</span>
            <span className={styles.noteTitle}>{n.title}</span>
          </a>
          <span className={styles.muted}>{n.summary}</span>
        </li>
      ))}
    </ul>
  );
}

/** Plain-text build log used as the README's at-a-glance summary; entries print one after another. */
export function OutputPanel({ title, lines }: { title: string; lines: string[] }) {
  return (
    <figure className={styles.output}>
      <figcaption>{title}</figcaption>
      <pre>
        {lines.map((line, i) => (
          <span key={i} className={styles.outLine}>{line}{i < lines.length - 1 ? '\n' : ''}</span>
        ))}
      </pre>
    </figure>
  );
}

export function Role({ children }: { children: ReactNode }) {
  return <p className={styles.role}>{children}</p>;
}

/** Contact links; hydrated pieces (the email link) are passed in as children from the page. */
export function ContactLine({ github, children }: { github: string; children?: ReactNode }) {
  return (
    <p className={styles.contact}>
      <a href={github} target="_blank" rel="noopener noreferrer">{github.replace('https://', '')} ↗</a>
      {children}
    </p>
  );
}

export interface OverviewEntry {
  href: string;
  name: string;
  extra?: string;
  period: string;
  sub: string;
}

export function OverviewList({ entries, more }: { entries: OverviewEntry[]; more?: { label: string; href: string } }) {
  return (
    <>
      <ul className={styles.overview}>
        {entries.map((e) => (
          <li key={e.href}>
            <a href={e.href}><strong>{e.name}</strong></a>
            {e.extra && <> · {e.extra}</>}
            <span className={styles.period}>{e.period}</span>
            <span className={styles.overviewSub}>{e.sub}</span>
          </li>
        ))}
      </ul>
      {more && <p className={styles.more}><a href={more.href}>{more.label}</a></p>}
    </>
  );
}
