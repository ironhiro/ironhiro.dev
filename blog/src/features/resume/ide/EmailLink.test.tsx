import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmailLink } from './EmailLink';

describe('EmailLink', () => {
  it('builds the mailto link after mounting', () => {
    render(<EmailLink email={{ user: 'someone', domain: 'example.com' }} />);
    expect(screen.getByRole('link', { name: 'someone@example.com' }).getAttribute('href')).toBe('mailto:someone@example.com');
  });
});
