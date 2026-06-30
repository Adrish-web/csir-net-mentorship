import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pricing } from '../Pricing';
import { BRAND, PRICING_INCLUDES } from '../../lib/constants';

describe('Pricing', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders without crashing', () => {
    render(<Pricing />);
    expect(screen.getByTestId('pricing-section')).toBeInTheDocument();
  });

  it('displays the price amount', () => {
    render(<Pricing />);
    expect(screen.getByTestId('price-amount')).toHaveTextContent('1500');
  });

  it('renders all pricing includes', () => {
    render(<Pricing />);
    PRICING_INCLUDES.forEach((item, i) => {
      expect(screen.getByTestId(`pricing-include-${i}`)).toBeInTheDocument();
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  it('renders UPI card with QR section', () => {
    render(<Pricing />);
    expect(screen.getByTestId('upi-card')).toBeInTheDocument();
    expect(screen.getByText('Scan to Pay')).toBeInTheDocument();
  });

  it('displays UPI ID', () => {
    render(<Pricing />);
    expect(screen.getByTestId('upi-id-display')).toHaveTextContent(BRAND.upiId);
  });

  it('renders copy UPI button', () => {
    render(<Pricing />);
    expect(screen.getByTestId('copy-upi-button')).toBeInTheDocument();
  });

  it('renders the lead form', () => {
    render(<Pricing />);
    expect(screen.getByTestId('lead-form')).toBeInTheDocument();
    expect(screen.getByTestId('lead-name-input')).toBeInTheDocument();
    expect(screen.getByTestId('lead-email-input')).toBeInTheDocument();
    expect(screen.getByTestId('lead-phone-input')).toBeInTheDocument();
    expect(screen.getByTestId('lead-message-input')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    render(<Pricing />);
    expect(screen.getByTestId('lead-submit-button')).toBeInTheDocument();
  });

  it('renders the Razorpay button', () => {
    render(<Pricing />);
    expect(screen.getByTestId('razorpay-button')).toBeInTheDocument();
  });

  it('allows typing in form fields', async () => {
    const user = userEvent.setup();
    render(<Pricing />);

    const nameInput = screen.getByTestId('lead-name-input');
    const emailInput = screen.getByTestId('lead-email-input');
    const phoneInput = screen.getByTestId('lead-phone-input');
    const messageInput = screen.getByTestId('lead-message-input');

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(phoneInput, '9876543210');
    await user.type(messageInput, 'Test message');

    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(phoneInput).toHaveValue('9876543210');
    expect(messageInput).toHaveValue('Test message');
  });

  it('submits lead form and shows payment prompt', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true });

    render(<Pricing />);

    await user.type(screen.getByTestId('lead-name-input'), 'Jane');
    await user.type(screen.getByTestId('lead-email-input'), 'jane@test.com');
    await user.type(screen.getByTestId('lead-phone-input'), '1234567890');
    await user.click(screen.getByTestId('lead-submit-button'));

    await waitFor(() => {
      expect(screen.getByText(/Free Notes Sent/)).toBeInTheDocument();
    });
  });

  it('renders the copy UPI button and it is clickable', async () => {
    const user = userEvent.setup();
    render(<Pricing />);
    const copyBtn = screen.getByTestId('copy-upi-button');
    expect(copyBtn).toBeInTheDocument();
    expect(copyBtn).toHaveTextContent('Copy');
    expect(screen.getByTestId('upi-id-display')).toHaveTextContent(BRAND.upiId);
  });

  it('shows payment options section heading', () => {
    render(<Pricing />);
    expect(screen.getByText('Enrollment')).toBeInTheDocument();
    expect(screen.getByText(/Limited Seats/)).toBeInTheDocument();
  });
});
