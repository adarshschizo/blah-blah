export type Product = {
    id: string;
    name: string;
    description: string;
    owner: string;
    status: string;
    createdAt: Date;
};

export type Shipment = {
    id: string;
    productId: string;
    from: string;
    to: string;
    status: string;
    shippedAt: Date;
    deliveredAt?: Date;
};

export type Role = {
    id: string;
    name: string;
    permissions: string[];
};

export type Contract = {
    address: string;
    abi: any;
};