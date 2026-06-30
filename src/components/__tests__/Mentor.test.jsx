import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Mentor } from '../Mentor';
import { MENTOR_CARDS } from '../../lib/constants';

describe('Mentor', () => {
  it('renders without crashing', () => {
    render(<Mentor />);
    expect(screen.getByTestId('mentor-section')).toBeInTheDocument();
  });

  it('displays the section heading', () => {
    render(<Mentor />);
    expect(screen.getByText('The Mentor')).toBeInTheDocument();
    expect(
      screen.getByText(/Researcher, Mentor & Top Ranker/)
    ).toBeInTheDocument();
  });

  it('renders the mentor portrait card', () => {
    render(<Mentor />);
    expect(screen.getByTestId('mentor-portrait-card')).toBeInTheDocument();
  });

  it('displays mentor name and degree', () => {
    render(<Mentor />);
    const names = screen.getAllByText('Adrish Ghosh');
    expect(names.length).toBeGreaterThanOrEqual(1);
    const degrees = screen.getAllByText(/BS-MS Dual Degree/);
    expect(degrees.length).toBeGreaterThanOrEqual(1);
  });

  it('displays verified researcher badge', () => {
    render(<Mentor />);
    expect(screen.getByText('Verified Researcher')).toBeInTheDocument();
  });

  it('displays location info', () => {
    render(<Mentor />);
    expect(
      screen.getByText(/Kolkata, India/)
    ).toBeInTheDocument();
  });

  it('renders all mentor credential cards', () => {
    render(<Mentor />);
    MENTOR_CARDS.forEach((c, i) => {
      expect(screen.getByTestId(`mentor-card-${i}`)).toBeInTheDocument();
    });
  });

  it('displays credential card titles and bodies', () => {
    render(<Mentor />);
    MENTOR_CARDS.forEach((c) => {
      expect(screen.getByText(c.title)).toBeInTheDocument();
      expect(screen.getByText(c.body)).toBeInTheDocument();
    });
  });

  it('renders social media links', () => {
    render(<Mentor />);
    const socialLinks = screen
      .getByTestId('mentor-portrait-card')
      .querySelectorAll('a[target="_blank"]');
    expect(socialLinks.length).toBe(3);
    socialLinks.forEach((link) => {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });
});
