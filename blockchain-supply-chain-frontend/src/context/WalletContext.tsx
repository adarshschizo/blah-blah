import React, { createContext, useContext } from 'react';
import { useWallet } from '../hooks/useWallet';

interface WalletContextType {
  walletAddress: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  isConnecting: boolean;
  error: string | null;
  chainId: number | null;
  balance: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { account, connect, disconnect, isConnecting, error, chainId, balance } = useWallet();

  return (
    <WalletContext.Provider value={{
      walletAddress: account,
      connectWallet: connect,
      disconnectWallet: disconnect,
      isConnecting,
      error,
      chainId,
      balance,
    }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWalletContext = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) throw new Error('useWalletContext must be used within a WalletProvider');
  return context;
};