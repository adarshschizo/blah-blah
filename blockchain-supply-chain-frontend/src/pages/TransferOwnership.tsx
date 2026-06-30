import React, { useState } from 'react';
import { useWalletContext } from '../context/WalletContext';
import { useContract } from '../hooks/useContract';
import { validatePositiveIntegerId, validateWalletAddress } from '../utils/validation';

const TransferOwnership = () => {
    const { walletAddress } = useWalletContext();
    const { transferOwnership, loading, error, txHash } = useContract();
    const [productId, setProductId] = useState('');
    const [newOwner, setNewOwner] = useState('');
    const [success, setSuccess] = useState<string | null>(null);
    const [validationError, setValidationError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccess(null);
        setValidationError(null);

        if (!validatePositiveIntegerId(productId)) {
            setValidationError('Product ID must be a non-negative integer.');
            return;
        }

        if (!validateWalletAddress(newOwner)) {
            setValidationError('Please enter a valid Ethereum wallet address (0x + 40 hex chars).');
            return;
        }

        try {
            await transferOwnership(Number(productId), newOwner.trim());
            setSuccess('Ownership transfer confirmed on-chain.');
            setProductId('');
            setNewOwner('');
        } catch {
            setSuccess(null);
        }
    };

    return (
        <div>
            <h1>Transfer Ownership</h1>
            <p className="page-intro">
                Securely transfer ownership of a supply chain asset to another wallet.
            </p>
            <div className="card card-constrained">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product ID</label>
                        <input
                            type="number"
                            placeholder="e.g. 1"
                            required
                            value={productId}
                            onChange={(e) => setProductId(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>New Owner Wallet Address</label>
                        <input
                            type="text"
                            placeholder="0x..."
                            required
                            className="mono"
                            value={newOwner}
                            onChange={(e) => setNewOwner(e.target.value)}
                        />
                    </div>

                    {!walletAddress && <div className="error-message">Connect your wallet to transfer ownership.</div>}
                    {validationError && <div className="error-message">{validationError}</div>}
                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="transfer-success">{success}</div>}
                    {txHash && <div className="text-muted mb-2">Transaction: {txHash}</div>}

                    <button type="submit" className="btn-primary w-full" disabled={loading || !walletAddress}>
                        {loading ? 'Submitting Transfer...' : 'Sign & Transfer'}
                    </button>
                </form>
            </div>
        </div>
    );
};
export default TransferOwnership;