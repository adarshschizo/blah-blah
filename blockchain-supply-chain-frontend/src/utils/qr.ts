import QRCode from 'qrcode';

export const generateQRCode = async (text: string): Promise<string> => {
    try {
        const qrCodeDataUrl = await QRCode.toDataURL(text);
        return qrCodeDataUrl;
    } catch (error) {
        console.error('Error generating QR code:', error);
        throw new Error('Failed to generate QR code');
    }
};

export const scanQRCode = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error('No file selected'));
            return;
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Failed to read image file'));

        reader.onload = () => {
            const src = reader.result;
            if (typeof src !== 'string') {
                reject(new Error('Invalid image content'));
                return;
            }

            const image = new Image();
            image.onerror = () => reject(new Error('Failed to load QR image'));
            image.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = image.width;
                canvas.height = image.height;

                const context = canvas.getContext('2d');
                if (!context) {
                    reject(new Error('Failed to initialize canvas context'));
                    return;
                }

                context.drawImage(image, 0, 0);
                const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                import('jsqr')
                    .then(({ default: jsQR }) => {
                        const decoded = jsQR(imageData.data, imageData.width, imageData.height);

                        if (!decoded?.data) {
                            reject(new Error('No valid QR code found in image'));
                            return;
                        }

                        resolve(decoded.data);
                    })
                    .catch(() => reject(new Error('Failed to load QR decoder')));
            };

            image.src = src;
        };

        reader.readAsDataURL(file);
    });
};