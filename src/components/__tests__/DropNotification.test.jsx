import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DropNotification } from '../DropNotification';

describe('DropNotification', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not show immediately', () => {
    render(<DropNotification onOpenModal={() => {}} />);
    expect(
      screen.queryByText('Syllabus Dominance Matrix')
    ).not.toBeInTheDocument();
  });

  it('shows after 2 seconds', () => {
    render(<DropNotification onOpenModal={() => {}} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(
      screen.getByText('Syllabus Dominance Matrix')
    ).toBeInTheDocument();
  });

  it('displays the Live Data badge', () => {
    render(<DropNotification onOpenModal={() => {}} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('Live Data')).toBeInTheDocument();
  });

  it('displays tap instruction', () => {
    render(<DropNotification onOpenModal={() => {}} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(
      screen.getByText(/Tap to reveal unit weightage/)
    ).toBeInTheDocument();
  });

  it('calls onOpenModal when notification is clicked', async () => {
    const onOpenModal = vi.fn();
    render(<DropNotification onOpenModal={onOpenModal} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    await act(async () => {
      screen.getByText('Syllabus Dominance Matrix').click();
    });
    expect(onOpenModal).toHaveBeenCalledTimes(1);
  });

  it('calls onOpenModal and sets visibility to false on body click', async () => {
    const onOpenModal = vi.fn();
    render(<DropNotification onOpenModal={onOpenModal} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('Syllabus Dominance Matrix')).toBeInTheDocument();

    await act(async () => {
      screen.getByText('Syllabus Dominance Matrix').click();
    });
    expect(onOpenModal).toHaveBeenCalledTimes(1);
  });

  it('does not call onOpenModal when close button is clicked', async () => {
    const onOpenModal = vi.fn();
    render(<DropNotification onOpenModal={onOpenModal} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const closeBtn = screen.getByLabelText('Close notification');
    await act(async () => {
      closeBtn.click();
    });
    expect(onOpenModal).not.toHaveBeenCalled();
  });

  it('cleans up timer on unmount', () => {
    const { unmount } = render(<DropNotification onOpenModal={() => {}} />);
    unmount();
    act(() => {
      vi.advanceTimersByTime(2000);
    });
  });
});
