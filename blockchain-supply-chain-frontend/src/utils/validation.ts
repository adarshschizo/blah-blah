export const validateProductName = (name: string): boolean => {
    return name.length > 0 && name.length <= 100;
};

export const validateProductDescription = (description: string): boolean => {
    return description.length <= 500;
};

export const validateProductPrice = (price: number): boolean => {
    return price > 0;
};

export const validateProductQuantity = (quantity: number): boolean => {
    return Number.isInteger(quantity) && quantity >= 0;
};

export const validateShipmentTrackingNumber = (trackingNumber: string): boolean => {
    const trackingNumberRegex = /^[A-Z0-9]{10,20}$/;
    return trackingNumberRegex.test(trackingNumber);
};

export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateWalletAddress = (address: string): boolean => {
    return /^0x[a-fA-F0-9]{40}$/.test(address.trim());
};

export const validatePositiveIntegerId = (value: string): boolean => {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed >= 0;
};