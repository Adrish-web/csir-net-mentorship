import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TrustBanner } from '../TrustBanner';

describe('TrustBanner', () => {
  it('renders without crashing', () => {
    render(<TrustBanner />);
    expect(
      screen.getByText('Academic Roots & Research Associations')
    ).toBeInTheDocument();
  });

  it('renders CSIR NET text mark', () => {
    render(<TrustBanner />);
    expect(screen.getByText('CSIR')).toBeInTheDocument();
    expect(screen.getByText('NET')).toBeInTheDocument();
  });

  it('renders IISER Kolkata text mark', () => {
    render(<TrustBanner />);
    expect(screen.getByText('IISER')).toBeInTheDocument();
    expect(screen.getByText('Kolkata')).toBeInTheDocument();
  });

  it('renders EMBO text mark', () => {
    render(<TrustBanner />);
    expect(screen.getByText('EMBO')).toBeInTheDocument();
  });

  it('renders Emory University image', () => {
    render(<TrustBanner />);
    const img = screen.getByAltText('Emory University');
    expect(img).toBeInTheDocument();
    expect(img.tagName).toBe('IMG');
  });

  it('shows text fallback when image fails to load', () => {
    render(<TrustBanner />);
    const img = screen.getByAltText('Emory University');
    fireEvent.error(img);
    expect(screen.getByText('EMORY')).toBeInTheDocument();
    expect(screen.getByText('UNIVERSITY')).toBeInTheDocument();
  });
});
