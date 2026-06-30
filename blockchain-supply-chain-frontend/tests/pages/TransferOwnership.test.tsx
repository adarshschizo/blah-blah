import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import TransferOwnership from '../../src/pages/TransferOwnership';

const mockTransferOwnership = vi.fn();

vi.mock('../../src/context/WalletContext', () => ({
  useWalletContext: () => ({
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
  }),
}));

vi.mock('../../src/hooks/useContract', () => ({
  useContract: () => ({
    transferOwnership: mockTransferOwnership,
    loading: false,
    error: null,
    txHash: null,
  }),
}));

describe('TransferOwnership', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('shows validation error for invalid wallet address', async () => {
    render(<TransferOwnership />);

    fireEvent.change(screen.getByPlaceholderText(/e.g. 1/i), { target: { value: '1' } });
    fireEvent.change(screen.getByPlaceholderText(/0x.../i), { target: { value: 'invalid' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign & Transfer/i }));

    expect(await screen.findByText(/valid Ethereum wallet address/i)).toBeInTheDocument();
    expect(mockTransferOwnership).not.toHaveBeenCalled();
  });

  test('submits transfer with validated values', async () => {
    mockTransferOwnership.mockResolvedValue({ hash: '0xabc' });
    render(<TransferOwnership />);

    fireEvent.change(screen.getByPlaceholderText(/e.g. 1/i), { target: { value: '3' } });
    fireEvent.change(screen.getByPlaceholderText(/0x.../i), {
      target: { value: '0x1234567890abcdef1234567890abcdef12345678' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign & Transfer/i }));

    await waitFor(() => {
      expect(mockTransferOwnership).toHaveBeenCalledWith(3, '0x1234567890abcdef1234567890abcdef12345678');
    });
  });
});
