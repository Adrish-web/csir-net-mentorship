import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OfferNotification } from '../OfferNotification';

describe('OfferNotification', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not show immediately', () => {
    render(<OfferNotification />);
    expect(screen.queryByText('Special Offer!')).not.toBeInTheDocument();
  });

  it('shows after 15 seconds', () => {
    render(<OfferNotification />);
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    expect(screen.getByText('Special Offer!')).toBeInTheDocument();
  });

  it('displays pricing information', () => {
    render(<OfferNotification />);
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    expect(screen.getByText(/₹1500\/mo/)).toBeInTheDocument();
    expect(screen.getByText(/₹2000\/mo/)).toBeInTheDocument();
  });

  it('displays the Instagram CTA', () => {
    render(<OfferNotification />);
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    const ctaLink = screen.getByText('Contact me on Instagram');
    expect(ctaLink.closest('a')).toHaveAttribute(
      'href',
      'https://www.instagram.com/the_celestial_conspiracy/'
    );
  });

  it('close button is clickable when visible', async () => {
    render(<OfferNotification />);
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    expect(screen.getByText('Special Offer!')).toBeInTheDocument();

    const closeBtn = screen.getByLabelText('Close offer');
    expect(closeBtn).toBeInTheDocument();
    await act(async () => {
      closeBtn.click();
    });
  });

  it('cleans up timer on unmount', () => {
    const { unmount } = render(<OfferNotification />);
    unmount();
    act(() => {
      vi.advanceTimersByTime(15000);
    });
  });
});
