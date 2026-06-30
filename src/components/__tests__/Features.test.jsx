import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Features } from '../Features';
import { FEATURES } from '../../lib/constants';

describe('Features', () => {
  it('renders without crashing', () => {
    render(<Features />);
    expect(screen.getByTestId('features-section')).toBeInTheDocument();
  });

  it('displays the section heading', () => {
    render(<Features />);
    expect(screen.getByText('Why this batch')).toBeInTheDocument();
    expect(screen.getByText(/serious aspirants/i)).toBeInTheDocument();
  });

  it('renders the features grid', () => {
    render(<Features />);
    expect(screen.getByTestId('features-grid')).toBeInTheDocument();
  });

  it('renders all feature cards', () => {
    render(<Features />);
    FEATURES.forEach((f, i) => {
      expect(screen.getByTestId(`feature-card-${i}`)).toBeInTheDocument();
    });
  });

  it('displays each feature title and body', () => {
    render(<Features />);
    FEATURES.forEach((f) => {
      expect(screen.getByText(f.title)).toBeInTheDocument();
      expect(screen.getByText(f.body)).toBeInTheDocument();
    });
  });

  it('renders numbered labels for each feature', () => {
    render(<Features />);
    FEATURES.forEach((_, i) => {
      expect(screen.getByText(`0${i + 1}`)).toBeInTheDocument();
    });
  });
});
