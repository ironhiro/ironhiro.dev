import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HybridDiagram } from './HybridDiagram';
import { PaymentDiagram } from './PaymentDiagram';

describe('diagrams', () => {
  it.each([
    ['payment', PaymentDiagram, /Attribute 리플렉션/],
    ['hybrid', HybridDiagram, /WebView2 브리지/],
  ])('%s diagram is an accessible image with a description', (_, Diagram, name) => {
    render(<Diagram />);
    expect(screen.getByRole('img', { name })).toBeTruthy();
  });
});
