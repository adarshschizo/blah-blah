import React, { useState } from 'react';
import QRScanner from '../components/QRScanner';
import { useContract } from '../hooks/useContract';
import { validatePositiveIntegerId } from '../utils/validation';

const Verify = () => {
    const [id, setId] = useState('');
    const [result, setResult] = useState<null | boolean>(null);
    const [validationError, setValidationError] = useState<string | null>(null);
    const { verifyProduct, loading, error } = useContract();

    const handleScannedValue = (value: string) => {
        const normalized = value.trim();
        const idCandidate = normalized.includes('/') ? normalized.split('/').pop() || '' : normalized;
        setId(idCandidate);
        setValidationError(null);
        setResult(null);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setValidationError(null);
        setResult(null);

        if (!validatePositiveIntegerId(id)) {
            setValidationError('Product Genesis ID must be a non-negative integer.');
            return;
        }

        try {
            const verified = await verifyProduct(Number(id));
            setResult(verified);
        } catch {
            setResult(null);
        }
    };

    return (
        <div>
            <h1>Verify Product Authenticity</h1>
            <p className="page-intro">
                Check the blockchain ledger to ensure a product is authentic and traces back to its original manufacturer.
            </p>
            
            <div className="verify-layout">
                <div className="card">
                    <h3>Manual Entry</h3>
                    <form onSubmit={handleVerify} className="verify-form">
                        <div className="form-group">
                            <label>Product Genesis ID</label>
                            <input 
                                type="text" 
                                value={id} 
                                onChange={e => setId(e.target.value)} 
                                placeholder="Enter ID to verify..." 
                                required
                            />
                        </div>
                        <button className="btn-primary" type="submit">Verify on Blockchain</button>
                    </form>

                    {validationError && <div className="error-message">{validationError}</div>}
                    {error && <div className="error-message">{error}</div>}
                    
                    {result === true && (
                        <div className="verify-banner verify-banner-success">
                            <h4 className="verify-banner-title verify-banner-title-success">✅ Authentic Product</h4>
                            <p className="timeline-note">This product's origin and chain of custody has been cryptographically verified on the ledger.</p>
                        </div>
                    )}

                    {result === false && (
                        <div className="verify-banner verify-banner-failure">
                            <h4 className="verify-banner-title verify-banner-title-failure">Verification Failed</h4>
                            <p className="timeline-note">No valid authenticity record was found for this product id.</p>
                        </div>
                    )}
                </div>
                
                <div className="card">
                    <QRScanner onScan={handleScannedValue} />
                    {loading && <p className="verify-loading-text">Checking ledger confirmation...</p>}
                </div>
            </div>
        </div>
    );
};
export default Verify;