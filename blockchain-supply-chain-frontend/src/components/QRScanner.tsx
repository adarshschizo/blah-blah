import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { scanQRCode } from '../utils/qr';

interface QRScannerProps {
    onScan?: (value: string) => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScan }) => {
    const [scannedData, setScannedData] = useState<string | null>(null);
    const [scanError, setScanError] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);

    const handleFileScan = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsScanning(true);
        setScanError(null);

        try {
            const decoded = await scanQRCode(file);
            setScannedData(decoded);
            onScan?.(decoded);
        } catch (err: any) {
            setScanError(err?.message || 'Failed to decode QR image');
        } finally {
            setIsScanning(false);
        }
    };

    return (
        <div className="qr-scanner">
            <div className="qr-preview">
                <QRCodeSVG value={scannedData || 'chaintrack-placeholder'} size={200} />
            </div>
            
            <h3 className="qr-title">Product QR Code</h3>
            <p className="qr-help">
                Upload a QR image from the supply chain label to decode it.
            </p>
            
            {scannedData && (
                <div className="qr-value">
                    {scannedData}
                </div>
            )}

            {scanError && <div className="error-message qr-error">{scanError}</div>}

            <input
                type="file"
                accept="image/*"
                onChange={handleFileScan}
                className="qr-input"
            />
            
            <button className="btn-primary w-full" type="button" disabled={isScanning}>
                {isScanning ? 'Decoding QR...' : 'Awaiting QR Image Upload'}
            </button>
        </div>
    );
};

export default QRScanner;