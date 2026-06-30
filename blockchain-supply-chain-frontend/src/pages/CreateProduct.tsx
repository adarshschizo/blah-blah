import React, { useState } from 'react';
import { useContract } from '../hooks/useContract';
import { useWalletContext } from '../context/WalletContext';
import { useNavigate } from 'react-router-dom';

const CreateProduct = () => {
    const { walletAddress } = useWalletContext();
    const { createProduct, loading, error, txHash } = useContract();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError(null);
        setSubmitSuccess(null);
        if (!walletAddress) {
            setSubmitError('Please connect your wallet first.');
            return;
        }
        
        try {
            await createProduct(formData.name, formData.description, walletAddress);
            setSubmitSuccess('Product created successfully on-chain.');
            navigate('/products');
        } catch (err) {
            console.error('Error creating product:', err);
            setSubmitError('Product creation failed. Please confirm wallet, network, and contract configuration.');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div>
            <h1>Create New Product</h1>
            <p className="page-intro">
                Register a new product asset on the blockchain ledger.
            </p>

            <div className="card card-constrained">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Premium Arabica Coffee Beans"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter detailed description, origins, or specs..."
                            rows={4}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Initial Owner Address</label>
                        <input
                            type="text"
                            value={walletAddress || 'Not connected'}
                            disabled
                            className="mono"
                        />
                        <small className="muted-small">
                            Set automatically to your connected wallet.
                        </small>
                    </div>

                    {submitError && <div className="error-message mb-2">{submitError}</div>}
                    {submitSuccess && <div className="transfer-success">{submitSuccess}</div>}
                    {error && <div className="error-message mb-2">{error}</div>}
                    {txHash && <div className="tx-hash">Transaction: {txHash}</div>}

                    <button 
                        type="submit" 
                        className="btn-primary w-full"
                        disabled={loading}
                    >
                        {loading ? 'Minting on Blockchain...' : 'Register Asset on Ledger'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateProduct;