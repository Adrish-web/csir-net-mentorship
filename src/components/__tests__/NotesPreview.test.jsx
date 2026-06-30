import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NotesPreview } from '../NotesPreview';

describe('NotesPreview', () => {
  afterEach(() => {
    document.body.style.overflow = 'unset';
  });

  it('renders without crashing', () => {
    render(<NotesPreview />);
    expect(screen.getByText('Study Material')).toBeInTheDocument();
  });

  it('displays the section heading', () => {
    render(<NotesPreview />);
    expect(screen.getByText('Concept-Focused Notes')).toBeInTheDocument();
  });

  it('renders all three note cards', () => {
    render(<NotesPreview />);
    expect(
      screen.getByText('Molecular Biology & DNA Replication')
    ).toBeInTheDocument();
    expect(screen.getByText('Cell Cycle & Apoptosis')).toBeInTheDocument();
    expect(
      screen.getByText('Biochemical Pathways & Metabolism')
    ).toBeInTheDocument();
  });

  it('displays unit labels for each note', () => {
    render(<NotesPreview />);
    expect(
      screen.getByText('Unit 3: Fundamental Processes')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Unit 2: Cellular Organization')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Unit 1: Molecules & Interaction')
    ).toBeInTheDocument();
  });

  it('displays page counts', () => {
    render(<NotesPreview />);
    expect(screen.getByText('18 Pages')).toBeInTheDocument();
    expect(screen.getByText('14 Pages')).toBeInTheDocument();
    expect(screen.getByText('22 Pages')).toBeInTheDocument();
  });

  it('renders preview buttons', () => {
    render(<NotesPreview />);
    const previewButtons = screen.getAllByText('Preview');
    expect(previewButtons.length).toBe(3);
  });

  it('opens the preview modal when Preview is clicked', async () => {
    const user = userEvent.setup();
    render(<NotesPreview />);

    const previewButtons = screen.getAllByText('Preview');
    await user.click(previewButtons[0]);

    expect(screen.getByText('Free Preview')).toBeInTheDocument();
    const titles = screen.getAllByText('Molecular Biology & DNA Replication');
    expect(titles.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Unlock the Full Document/)).toBeInTheDocument();
  });

  it('locks body scroll when modal is open', async () => {
    const user = userEvent.setup();
    render(<NotesPreview />);

    const previewButtons = screen.getAllByText('Preview');
    await user.click(previewButtons[0]);

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('shows remaining pages count in paywall', async () => {
    const user = userEvent.setup();
    render(<NotesPreview />);

    const previewButtons = screen.getAllByText('Preview');
    await user.click(previewButtons[0]);

    expect(screen.getByText('17 pages')).toBeInTheDocument();
  });

  it('displays Enroll to Unlock CTA in modal', async () => {
    const user = userEvent.setup();
    render(<NotesPreview />);

    const previewButtons = screen.getAllByText('Preview');
    await user.click(previewButtons[0]);

    expect(
      screen.getByText('Enroll to Unlock All Notes')
    ).toBeInTheDocument();
  });
});
