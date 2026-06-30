import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  it('renders without crashing', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
  });

  it('displays the brand name', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByText('Adrish Ghosh')).toBeInTheDocument();
  });

  it('renders the logo link', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByTestId('navbar-logo')).toBeInTheDocument();
  });

  it('renders all navigation links', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByTestId('nav-link-mentor')).toBeInTheDocument();
    expect(screen.getByTestId('nav-link-research')).toBeInTheDocument();
    expect(screen.getByTestId('nav-link-notes')).toBeInTheDocument();
    expect(screen.getByTestId('nav-link-features')).toBeInTheDocument();
    expect(screen.getByTestId('nav-link-pricing')).toBeInTheDocument();
  });

  it('renders the enroll button', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByTestId('navbar-enroll-button')).toBeInTheDocument();
    expect(screen.getByTestId('navbar-enroll-button')).toHaveTextContent('Enroll Now');
  });

  it('calls onEnroll when enroll button is clicked', async () => {
    const onEnroll = vi.fn();
    render(<Navbar onEnroll={onEnroll} />);
    await userEvent.click(screen.getByTestId('navbar-enroll-button'));
    expect(onEnroll).toHaveBeenCalledTimes(1);
  });

  it('renders the mobile menu toggle', () => {
    render(<Navbar onEnroll={() => {}} />);
    expect(screen.getByTestId('navbar-mobile-toggle')).toBeInTheDocument();
  });

  it('shows mobile menu when toggle is clicked', async () => {
    render(<Navbar onEnroll={() => {}} />);
    await userEvent.click(screen.getByTestId('navbar-mobile-toggle'));
    expect(screen.getByTestId('mobile-nav-link-mentor')).toBeInTheDocument();
    expect(screen.getByTestId('mobile-nav-link-pricing')).toBeInTheDocument();
    expect(screen.getByTestId('mobile-navbar-enroll-button')).toBeInTheDocument();
  });

  it('hides mobile menu when toggle is clicked again', async () => {
    render(<Navbar onEnroll={() => {}} />);
    const toggle = screen.getByTestId('navbar-mobile-toggle');
    await userEvent.click(toggle);
    expect(screen.getByTestId('mobile-nav-link-mentor')).toBeInTheDocument();
    await userEvent.click(toggle);
    expect(screen.queryByTestId('mobile-nav-link-mentor')).not.toBeInTheDocument();
  });

  it('calls onEnroll and closes menu on mobile enroll click', async () => {
    const onEnroll = vi.fn();
    render(<Navbar onEnroll={onEnroll} />);
    await userEvent.click(screen.getByTestId('navbar-mobile-toggle'));
    await userEvent.click(screen.getByTestId('mobile-navbar-enroll-button'));
    expect(onEnroll).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('mobile-nav-link-mentor')).not.toBeInTheDocument();
  });

  it('applies scrolled style when window scrolls', () => {
    render(<Navbar onEnroll={() => {}} />);
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
    fireEvent.scroll(window);
    const nav = screen.getByTestId('navbar');
    expect(nav.className).toContain('backdrop-blur');
  });
});
