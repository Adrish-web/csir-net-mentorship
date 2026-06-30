import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Hero } from '../Hero';
import { TRUST_BADGES } from '../../lib/constants';

describe('Hero', () => {
  it('renders without crashing', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-section')).toBeInTheDocument();
  });

  it('displays the eyebrow badge', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-eyebrow')).toBeInTheDocument();
    expect(screen.getByTestId('hero-eyebrow').textContent).toContain('CSIR NET');
  });

  it('displays the headline', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-headline')).toBeInTheDocument();
    expect(screen.getByText(/JRF is Yours/)).toBeInTheDocument();
  });

  it('displays the subheadline', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-subheadline')).toBeInTheDocument();
    expect(screen.getByText(/Concept-First Teaching/)).toBeInTheDocument();
  });

  it('renders trust badges', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-trust-badges')).toBeInTheDocument();
    TRUST_BADGES.forEach((b, idx) => {
      expect(screen.getByTestId(`trust-badge-${idx}`)).toBeInTheDocument();
      expect(screen.getByText(b.label)).toBeInTheDocument();
    });
  });

  it('renders primary CTA with pricing text', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    const cta = screen.getByTestId('hero-primary-cta');
    expect(cta).toHaveTextContent(/Join the Batch/);
  });

  it('calls onPrimary when primary CTA is clicked', async () => {
    const onPrimary = vi.fn();
    render(<Hero onPrimary={onPrimary} onSecondary={() => {}} />);
    await userEvent.click(screen.getByTestId('hero-primary-cta'));
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });

  it('renders secondary CTA', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    const cta = screen.getByTestId('hero-secondary-cta');
    expect(cta).toHaveTextContent('View Mentor Profile');
  });

  it('calls onSecondary when secondary CTA is clicked', async () => {
    const onSecondary = vi.fn();
    render(<Hero onPrimary={() => {}} onSecondary={onSecondary} />);
    await userEvent.click(screen.getByTestId('hero-secondary-cta'));
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it('renders stats strip', () => {
    render(<Hero onPrimary={() => {}} onSecondary={() => {}} />);
    expect(screen.getByTestId('hero-stats')).toBeInTheDocument();
    expect(screen.getByText('AIR 86')).toBeInTheDocument();
    expect(screen.getByText('Top 1%')).toBeInTheDocument();
    expect(screen.getByText('Emory, USA')).toBeInTheDocument();
  });
});
