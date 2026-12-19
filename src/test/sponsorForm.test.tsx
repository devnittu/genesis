import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SponsorEnquiryForm } from '../components/forms/SponsorEnquiryForm';

function fillValidForm() {
  fireEvent.change(screen.getByLabelText(/Organisation \/ Company/i), {
    target: { value: 'Astral Works Pvt Ltd' },
  });
  fireEvent.change(screen.getByLabelText(/Contact Name/i), {
    target: { value: 'Kavya Sharma' },
  });
  fireEvent.change(screen.getByLabelText(/^Email/i), {
    target: { value: 'kavya@astralworks.dev' },
  });
  fireEvent.change(screen.getByLabelText(/^Phone/i), {
    target: { value: '+91 9876543210' },
  });
  fireEvent.change(screen.getByLabelText(/^Message/i), {
    target: { value: 'Interested in sponsoring Genesis track prizes and mentorship.' },
  });
}

describe('Phase 7 Sponsor Enquiry Form & Backend Boundary', () => {
  it('validates all required fields client-side before any submission', () => {
    const fetchSpy = vi.fn();
    render(<SponsorEnquiryForm endpointOverride="https://example.test/api/sponsor" fetchImpl={fetchSpy} />);

    fireEvent.click(screen.getByRole('button', { name: /Send Sponsorship Enquiry/i }));

    expect(screen.getByText(/Please enter your organisation or company name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a contact person name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid work or contact email/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid phone number/i)).toBeInTheDocument();
    expect(screen.getByText(/Please add a short message/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('never fakes success when no backend endpoint is configured', async () => {
    render(<SponsorEnquiryForm endpointOverride={null} />);
    fillValidForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Sponsorship Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByText(/Not Sent — No Live Backend Connected Yet/i)).toBeInTheDocument();
    });
    expect(screen.queryByText(/Enquiry Confirmed by Server/i)).not.toBeInTheDocument();
  });

  it('shows server-confirmed success ONLY when a real endpoint returns HTTP 2xx', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ message: 'Received by Genesis partnership desk.' }),
    }) as unknown as typeof fetch;

    render(
      <SponsorEnquiryForm
        endpointOverride="https://api.genesis.example/sponsor"
        fetchImpl={mockFetch}
      />
    );
    fillValidForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Sponsorship Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Confirmed by Server/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Received by Genesis partnership desk\./i)).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('surfaces honest error state when server returns HTTP 500', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    }) as unknown as typeof fetch;

    render(
      <SponsorEnquiryForm
        endpointOverride="https://api.genesis.example/sponsor"
        fetchImpl={mockFetch}
      />
    );
    fillValidForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Sponsorship Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByText(/Delivery Failed/i)).toBeInTheDocument();
    });
    expect(screen.queryByText(/Enquiry Confirmed by Server/i)).not.toBeInTheDocument();
  });
});
