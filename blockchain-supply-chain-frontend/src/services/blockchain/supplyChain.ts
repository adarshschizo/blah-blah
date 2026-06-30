import { ethers } from 'ethers';
import { SupplyChainABI } from './contracts/SupplyChainABI';
import { ENV } from '../../config/env';
import { fetchShipments } from '../api';

const getProvider = () => {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  return new ethers.providers.Web3Provider(window.ethereum);
};

const getSignerContract = async () => {
  const provider = getProvider();
  await provider.send('eth_requestAccounts', []);
  const signer = provider.getSigner();
  return new ethers.Contract(ENV.CONTRACT_ADDRESS, SupplyChainABI, signer);
};

const getReadContract = () => {
  const provider = getProvider();
  return new ethers.Contract(ENV.CONTRACT_ADDRESS, SupplyChainABI, provider);
};

export const initializeBlockchain = async () => {
  if (!window.ethereum) throw new Error('Please install MetaMask');
  const provider = getProvider();
  await provider.send('eth_requestAccounts', []);
};

export const createProduct = async (name: string, description: string, owner: string) => {
  const contract = await getSignerContract();
  const tx = await contract.createProduct(name, description, owner);
  await tx.wait();
  return tx;
};

export const getProduct = async (productId: number) => {
  const contract = getReadContract();
  const result = await contract.getProduct(productId);
  return {
    id: productId,
    name: result[0],
    description: result[1],
    owner: result[2],
    status: 'active',
  };
};

export const getProducts = async (count: number = 20) => {
  const contract = getReadContract();
  const products = [];
  for (let i = 0; i < count; i++) {
    try {
      const result = await contract.getProduct(i);
      if (result[0]) products.push({ id: i, name: result[0], description: result[1], owner: result[2], status: 'active' });
    } catch { break; }
  }
  return products;
};

export const transferOwnership = async (productId: number, newOwner: string) => {
  const contract = await getSignerContract();
  const tx = await contract.transferOwnership(productId, newOwner);
  await tx.wait();
  return tx;
};

export const verifyProduct = async (productId: number): Promise<boolean> => {
  const contract = getReadContract();
  return await contract.verifyProduct(productId);
};

// Shipments are tracked via the REST API since they're off-chain
export const getShipments = async () => {
  return fetchShipments();
};