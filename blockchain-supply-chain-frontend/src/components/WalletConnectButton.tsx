import React from 'react';
import { useWalletContext } from '../context/WalletContext';

const WalletConnectButton: React.FC = () => {
    const { walletAddress, connectWallet, disconnectWallet, isConnecting, balance } = useWalletContext();

    const formatAddress = (address: string) => `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;

    if (walletAddress) {
        return (
            <div className="wallet-info">
                {balance && <span className="wallet-balance">{balance} ETH</span>}
                <span className="address-badge">{formatAddress(walletAddress)}</span>
                <button className="disconnect-btn" onClick={disconnectWallet}>Disconnect</button>
            </div>
        );
    }

    return (
        <button className="btn-primary" onClick={connectWallet} disabled={isConnecting}>
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </button>
    );
};

export default WalletConnectButton;