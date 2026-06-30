import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import Verify from '../../src/pages/Verify';

const mockVerifyProduct = vi.fn();

vi.mock('../../src/hooks/useContract', () => ({
  useContract: () => ({
    verifyProduct: mockVerifyProduct,
    loading: false,
    error: null,
  }),
}));

describe('Verify', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('shows validation error for non numeric id', async () => {
    render(<Verify />);

    fireEvent.change(screen.getByPlaceholderText(/Enter ID to verify/i), { target: { value: 'abc' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify on Blockchain/i }));

    expect(await screen.findByText(/must be a non-negative integer/i)).toBeInTheDocument();
    expect(mockVerifyProduct).not.toHaveBeenCalled();
  });

  test('calls verifyProduct with numeric id', async () => {
    mockVerifyProduct.mockResolvedValue(true);
    render(<Verify />);

    fireEvent.change(screen.getByPlaceholderText(/Enter ID to verify/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify on Blockchain/i }));

    await waitFor(() => {
      expect(mockVerifyProduct).toHaveBeenCalledWith(2);
    });
  });
});
