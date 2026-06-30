import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Research } from '../Research';

describe('Research', () => {
  it('renders without crashing', () => {
    render(<Research />);
    expect(screen.getByText(/Active Science/)).toBeInTheDocument();
  });

  it('displays section heading', () => {
    render(<Research />);
    expect(screen.getByText(/Publications/)).toBeInTheDocument();
    expect(screen.getByText('Ongoing Research')).toBeInTheDocument();
  });

  it('renders the published paper card', () => {
    render(<Research />);
    expect(screen.getByText('Published Paper')).toBeInTheDocument();
    expect(screen.getByText('Translational Oncology')).toBeInTheDocument();
    expect(screen.getByText('(2025)')).toBeInTheDocument();
  });

  it('displays the paper title', () => {
    render(<Research />);
    expect(
      screen.getByText(/Connexin43 functions as a non-canonical/)
    ).toBeInTheDocument();
  });

  it('highlights Adrish Ghosh in author list', () => {
    render(<Research />);
    const highlighted = screen.getAllByText('Adrish Ghosh');
    expect(highlighted.length).toBeGreaterThanOrEqual(1);
  });

  it('renders research breakdown sections', () => {
    render(<Research />);
    expect(screen.getByText('Background')).toBeInTheDocument();
    expect(screen.getByText('Findings')).toBeInTheDocument();
    expect(screen.getByText('Conclusion')).toBeInTheDocument();
  });

  it('renders the Elsevier paper link', () => {
    render(<Research />);
    const link = screen.getByText('View Paper on Elsevier');
    expect(link.closest('a')).toHaveAttribute(
      'href',
      'https://doi.org/10.1016/j.tranon.2024.102463'
    );
    expect(link.closest('a')).toHaveAttribute('target', '_blank');
  });

  it('renders the ongoing project card', () => {
    render(<Research />);
    expect(screen.getByText('Ongoing Project')).toBeInTheDocument();
    expect(
      screen.getByText(/Role of novel isoform of Pannexin/)
    ).toBeInTheDocument();
  });
});
