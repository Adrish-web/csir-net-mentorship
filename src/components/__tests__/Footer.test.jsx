import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '../Footer';
import { BRAND } from '../../lib/constants';

describe('Footer', () => {
  it('renders without crashing', () => {
    render(<Footer />);
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('displays the brand name', () => {
    render(<Footer />);
    expect(screen.getByText(BRAND.name)).toBeInTheDocument();
  });

  it('displays the brand tagline', () => {
    render(<Footer />);
    expect(screen.getByText(BRAND.tagline)).toBeInTheDocument();
  });

  it('renders the email link with correct href', () => {
    render(<Footer />);
    const emailLink = screen.getByTestId('footer-email');
    expect(emailLink).toHaveAttribute('href', `mailto:${BRAND.email}`);
    expect(emailLink).toHaveTextContent(BRAND.email);
  });

  it('renders the phone link with correct href', () => {
    render(<Footer />);
    const phoneLink = screen.getByTestId('footer-phone');
    expect(phoneLink).toHaveAttribute('href', `tel:${BRAND.phone}`);
    expect(phoneLink).toHaveTextContent(BRAND.phone);
  });

  it('renders social media links', () => {
    render(<Footer />);
    const socialLinks = screen.getAllByRole('link').filter(
      (link) => link.getAttribute('target') === '_blank'
    );
    expect(socialLinks.length).toBe(3);
    socialLinks.forEach((link) => {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('displays the current year in copyright', () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it('displays the disclaimer section', () => {
    render(<Footer />);
    expect(screen.getByText('Disclaimer')).toBeInTheDocument();
    expect(
      screen.getByText(/independent mentorship initiative/i)
    ).toBeInTheDocument();
  });
});
