import React from 'react';
import { useWalletContext } from '../context/WalletContext';

const Header: React.FC = () => {
    const { walletAddress, disconnectWallet, balance } = useWalletContext();

    const formatAddress = (address: string) => {
        return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    };

    return (
        <header className="header">
            <div className="header-title">
               {/* Title removed here since it's in sidebar */}
            </div>
            
            {walletAddress && (
                <div className="wallet-info">
                    {balance && <span className="balance">{balance} ETH</span>}
                    <span className="address-badge">{formatAddress(walletAddress)}</span>
                    <button className="disconnect-btn" onClick={disconnectWallet}>
                        Disconnect
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;