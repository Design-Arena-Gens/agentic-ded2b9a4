import {describe, expect, it, jest} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import Home from '@/app/page';

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({children, href}: {children: React.ReactNode; href: string}) => (
    <a href={href}>{children}</a>
  )
}));

describe('Home', () => {
  it('renders hero heading', () => {
    render(<Home />);
    expect(screen.getByRole('heading', {name: /decode the spectral imprint of kññ/i})).toBeTruthy();
  });

  it('lists spectrum layers', () => {
    render(<Home />);
    expect(screen.getByText('Δ Phase')).toBeTruthy();
    expect(screen.getByText('Σ Harmonics')).toBeTruthy();
    expect(screen.getByText('Ω Cutoff')).toBeTruthy();
  });
});
