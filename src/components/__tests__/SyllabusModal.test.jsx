import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SyllabusModal } from '../SyllabusModal';
import { SYLLABUS_DATA, KEY_FINDINGS } from '../../lib/constants';

describe('SyllabusModal', () => {
  it('renders nothing when isOpen is false', () => {
    const { container } = render(
      <SyllabusModal isOpen={false} onClose={() => {}} />
    );
    expect(container.innerHTML).toBe('');
  });

  it('renders modal content when isOpen is true', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    expect(screen.getByText(/Syllabus Dominance/)).toBeInTheDocument();
    expect(screen.getByText('Matrix')).toBeInTheDocument();
  });

  it('displays the header with title', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    expect(screen.getByText('Grandmaster Overview')).toBeInTheDocument();
  });

  it('renders the data table with first three rows visible', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    const firstThree = SYLLABUS_DATA.slice(0, 3);
    firstThree.forEach((row) => {
      const matches = screen.getAllByText(row.unit);
      expect(matches.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('renders key findings section', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    expect(screen.getByText('Key Points')).toBeInTheDocument();
    const firstTwo = KEY_FINDINGS.slice(0, 2);
    firstTwo.forEach((finding) => {
      expect(screen.getByText(finding.text)).toBeInTheDocument();
    });
  });

  it('renders Priority Analytics heading', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    expect(screen.getByText('Priority Analytics')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    render(<SyllabusModal isOpen={true} onClose={onClose} />);
    const closeButtons = screen.getAllByRole('button');
    const headerClose = closeButtons.find(
      (btn) => !btn.getAttribute('aria-label')
    );
    if (headerClose) {
      await userEvent.click(headerClose);
      expect(onClose).toHaveBeenCalled();
    }
  });

  it('locks body scroll when open', () => {
    render(<SyllabusModal isOpen={true} onClose={() => {}} />);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores body scroll when closed', () => {
    const { rerender } = render(
      <SyllabusModal isOpen={true} onClose={() => {}} />
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(<SyllabusModal isOpen={false} onClose={() => {}} />);
    expect(document.body.style.overflow).toBe('unset');
  });
});
