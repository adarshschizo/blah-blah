import { ethers } from 'ethers';
import { SupplyChainABI } from './contracts/SupplyChainABI';
import { ENV } from '../../config/env';

let provider: ethers.providers.Web3Provider | null = null;
let signer: ethers.Signer | null = null;

export const connectProvider = async () => {
    if (window.ethereum) {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
    } else {
        console.error("Please install a web3 wallet like MetaMask.");
    }
};

export const getSupplyChainContract = () => {
    if (!signer) {
        throw new Error("Signer is not initialized. Please connect to the provider first.");
    }
    return new ethers.Contract(ENV.CONTRACT_ADDRESS, SupplyChainABI, signer);
};

export const getProvider = () => provider;