import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import WalletConnectButton from '../../src/components/WalletConnectButton';

const mockUseWalletContext = vi.fn();

vi.mock('../../src/context/WalletContext', () => ({
  useWalletContext: () => mockUseWalletContext(),
}));

describe('WalletConnectButton', () => {
    const mockConnectWallet = vi.fn();
    const mockDisconnectWallet = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    const renderComponent = (isConnected = false) => {
        mockUseWalletContext.mockReturnValue({
            walletAddress: isConnected ? '0x1234567890abcdef1234567890abcdef12345678' : null,
            connectWallet: mockConnectWallet,
            disconnectWallet: mockDisconnectWallet,
            isConnecting: false,
            error: null,
            chainId: 1,
            balance: '1.2500',
        });
        render(<WalletConnectButton />);
    };

    test('renders connect button when not connected', () => {
        renderComponent(false);
        const button = screen.getByRole('button', { name: /connect wallet/i });
        expect(button).toBeInTheDocument();
    });

    test('calls connectWallet when connect button is clicked', () => {
        renderComponent(false);
        const button = screen.getByRole('button', { name: /connect wallet/i });
        fireEvent.click(button);
        expect(mockConnectWallet).toHaveBeenCalledTimes(1);
    });

    test('renders disconnect button when connected', () => {
        renderComponent(true);
        const button = screen.getByRole('button', { name: /disconnect/i });
        expect(button).toBeInTheDocument();
    });

    test('calls disconnectWallet when disconnect button is clicked', () => {
        renderComponent(true);
        const button = screen.getByRole('button', { name: /disconnect/i });
        fireEvent.click(button);
        expect(mockDisconnectWallet).toHaveBeenCalledTimes(1);
    });
});