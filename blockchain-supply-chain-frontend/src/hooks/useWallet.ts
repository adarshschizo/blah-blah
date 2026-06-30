import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const useWallet = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [balance, setBalance] = useState<string | null>(null);

  const fetchBalance = useCallback(async (address: string) => {
    try {
      if (window.ethereum) {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const bal = await provider.getBalance(address);
        setBalance(parseFloat(ethers.utils.formatEther(bal)).toFixed(4));
      }
    } catch { setBalance(null); }
  }, []);

  const checkExistingConnection = useCallback(async () => {
    if (!window.ethereum) return;
    try {
      const accounts: string[] = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        await fetchBalance(accounts[0]);
        const chainIdHex: string = await window.ethereum.request({ method: 'eth_chainId' });
        setChainId(parseInt(chainIdHex, 16));
      }
    } catch { /* No existing connection */ }
  }, [fetchBalance]);

  useEffect(() => {
    checkExistingConnection();
    if (!window.ethereum) return;
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) { setAccount(accounts[0]); fetchBalance(accounts[0]); }
      else { setAccount(null); setBalance(null); setChainId(null); }
    };
    const handleChainChanged = (hex: string) => { setChainId(parseInt(hex, 16)); window.location.reload(); };
    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);
    return () => {
      if (window.ethereum?.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [checkExistingConnection, fetchBalance]);

  const connect = useCallback(async () => {
    if (!window.ethereum) { setError('MetaMask is not installed. Please install MetaMask.'); return; }
    setIsConnecting(true); setError(null);
    try {
      const accounts: string[] = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
      await fetchBalance(accounts[0]);
      const hex: string = await window.ethereum.request({ method: 'eth_chainId' });
      setChainId(parseInt(hex, 16));
    } catch (err: any) {
      setError(err.code === 4001 ? 'Connection rejected by user.' : err.message || 'Failed to connect wallet');
    } finally { setIsConnecting(false); }
  }, [fetchBalance]);

  const disconnect = useCallback(() => {
    setAccount(null); setBalance(null); setChainId(null); setError(null);
  }, []);

  return { account, connect, disconnect, isConnecting, error, chainId, balance };
};

export default useWallet;