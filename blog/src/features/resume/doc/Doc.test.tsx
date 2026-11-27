import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { jobs, notes, sideProjects } from '../data';
import { H1, H2, JobView, NoteList, OutputPanel, Points, ProjectView } from './Doc';

describe('Doc', () => {
  it('hides the markdown marker from the accessible heading name', () => {
    render(<H2 id="x">기술</H2>);
    expect(screen.getByRole('heading', { level: 2, name: '기술' })).toBeTruthy();
  });

  it('renders each point with its result', () => {
    render(<Points points={[{ text: '한 일', result: '결과값' }, { text: '결과 없음' }]} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain('결과: 결과값');
    expect(items[1].textContent).toBe('결과 없음');
  });

  it('renders a job with tech and collaboration lines and numbered items', () => {
    const job = jobs[0];
    render(<JobView job={job} />);
    expect(screen.getByRole('heading', { level: 2, name: job.company })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: new RegExp(`^1\. ${job.items[0].title}`) })).toBeTruthy();
    expect(screen.getAllByText('기술').length).toBeGreaterThan(0);
    expect(screen.getAllByText('협업').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Payment\.md/ }).getAttribute('href')).toBe('/notes/payment');
  });

  it('renders project screenshots with alt text and external links', () => {
    const project = sideProjects.find((p) => p.shots)!;
    render(<ProjectView project={project} />);
    expect(screen.getAllByRole('img').length).toBe(project.shots!.length);
    expect(screen.getByRole('link', { name: new RegExp(project.links[0].label) }).getAttribute('target')).toBe('_blank');
  });

  it('links every note', () => {
    render(<NoteList notes={notes} hrefOf={(s) => `/notes/${s}`} />);
    expect(screen.getAllByRole('link')).toHaveLength(notes.length);
  });

  it('prints output lines as preformatted text', () => {
    const { container } = render(<OutputPanel title="출력" lines={['a', 'b']} />);
    expect(container.querySelector('pre')?.textContent).toBe('a\nb');
  });

  it('adds a decorative caret to the title only when asked', () => {
    const { container } = render(<H1 cursor>조용현</H1>);
    expect(screen.getByRole('heading', { level: 1, name: '조용현' })).toBeTruthy();
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
  });
});
