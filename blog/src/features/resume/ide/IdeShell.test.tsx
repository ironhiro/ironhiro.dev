import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { explorer, tabs } from '../data';
import { IdeShell } from './IdeShell';

const base = { title: 'ironhiro.sln', solution: 'ironhiro', explorer, links: [], tabs, status: ['C#', 'ironhiro.dev'] };

describe('IdeShell', () => {
  it('renders the document, marks the active tab and shows the breadcrumb', () => {
    render(
      <IdeShell {...base} activeHref="/projects" breadcrumb={['Resume', 'Projects.md']} actions={<button type="button">theme</button>}>
        <p>body</p>
      </IdeShell>,
    );
    expect(screen.getByRole('main').textContent).toBe('body');
    const tabNav = screen.getByRole('navigation', { name: '열린 문서' });
    expect(within(tabNav).getByRole('link', { name: 'Projects.md' }).getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('button', { name: 'theme' })).toBeTruthy();
    expect(screen.getByText('ironhiro.dev')).toBeTruthy();
  });

  it('opens an extra tab for a page that is not a fixed tab', () => {
    render(
      <IdeShell {...base} activeHref="/notes/payment" breadcrumb={['Notes', 'Payment.md']}>
        <p>note</p>
      </IdeShell>,
    );
    const tabNav = screen.getByRole('navigation', { name: '열린 문서' });
    const tab = within(tabNav).getByRole('link', { name: 'Payment.md' });
    expect(tab.getAttribute('href')).toBe('/notes/payment');
    expect(tab.getAttribute('aria-current')).toBe('page');
  });
});
