import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { notes } from '../data';
import { noteBodies } from './index';

describe('notes', () => {
  it('has a body for every listed note and no orphan bodies', () => {
    expect(Object.keys(noteBodies).sort()).toEqual(notes.map((n) => n.slug).sort());
  });

  it.each(notes.map((n) => n.slug))('renders the %s note with section headings', (slug) => {
    const Body = noteBodies[slug];
    render(<Body />);
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(1);
  });
});
