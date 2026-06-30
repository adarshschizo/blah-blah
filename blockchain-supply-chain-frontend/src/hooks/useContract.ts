import { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import { SupplyChainABI } from '../services/blockchain/contracts/SupplyChainABI';
import { ENV } from '../config/env';

const getContract = async (readOnly = false) => {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  if (readOnly) return new ethers.Contract(ENV.CONTRACT_ADDRESS, SupplyChainABI, provider);
  const signer = provider.getSigner();
  return new ethers.Contract(ENV.CONTRACT_ADDRESS, SupplyChainABI, signer);
};

export const useContract = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const createProduct = useCallback(async (name: string, description: string, ownerAddress: string) => {
    setLoading(true); setError(null); setTxHash(null);
    try {
      const contract = await getContract();
      const tx = await (contract as any).createProduct(name, description, ownerAddress);
      setTxHash(tx.hash);
      await tx.wait();
      return tx;
    } catch (err: any) {
      setError(err.reason || err.message || 'Transaction failed');
      throw err;
    } finally { setLoading(false); }
  }, []);

  const getProduct = useCallback(async (productId: number) => {
    try {
      const contract = await getContract(true);
      return await (contract as any).getProduct(productId);
    } catch (err: any) {
      throw new Error(err.reason || err.message);
    }
  }, []);

  const transferOwnership = useCallback(async (productId: number, newOwner: string) => {
    setLoading(true); setError(null); setTxHash(null);
    try {
      const contract = await getContract();
      const tx = await (contract as any).transferOwnership(productId, newOwner);
      setTxHash(tx.hash);
      await tx.wait();
      return tx;
    } catch (err: any) {
      setError(err.reason || err.message || 'Transfer failed');
      throw err;
    } finally { setLoading(false); }
  }, []);

  const verifyProduct = useCallback(async (productId: number) => {
    try {
      const contract = await getContract(true);
      return await (contract as any).verifyProduct(productId);
    } catch (err: any) {
      throw new Error(err.reason || err.message);
    }
  }, []);

  return { createProduct, getProduct, transferOwnership, verifyProduct, loading, error, txHash };
};

export default useContract;