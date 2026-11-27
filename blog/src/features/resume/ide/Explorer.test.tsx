import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { explorer } from '../data';

const links = [
  { label: 'GitHub', href: 'https://github.com/ironhiro', icon: 'github' as const },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/example', icon: 'linkedin' as const },
];
import { Explorer } from './Explorer';

describe('Explorer', () => {
  it('lists every file as a link and marks the active one', () => {
    render(<Explorer nodes={explorer} links={links} activeHref="/experience" solution="ironhiro" />);
    const active = screen.getByRole('link', { name: /Experience\.md/ });
    expect(active.getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('link', { name: /README\.md/ }).getAttribute('aria-current')).toBeNull();
    expect(screen.getByRole('link', { name: /Payment\.md/ }).getAttribute('href')).toBe('/notes/payment');
  });

  it('shows profile links as labelled icons that open in a new tab', () => {
    render(<Explorer nodes={explorer} links={links} activeHref="/" solution="ironhiro" />);
    for (const name of ['GitHub', 'LinkedIn']) {
      const link = screen.getByRole('link', { name });
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.querySelector('svg')).toBeTruthy();
    }
  });

  it('hides the links section when there are no links', () => {
    render(<Explorer nodes={explorer} links={[]} activeHref="/" solution="ironhiro" />);
    expect(screen.queryByText('Links')).toBeNull();
  });
});
