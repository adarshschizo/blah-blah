export interface Contract {
    address: string;
    abi: any[];
}

export interface SupplyChainContract extends Contract {
    createProduct: (name: string, description: string, owner: string) => Promise<void>;
    transferOwnership: (productId: string, newOwner: string) => Promise<void>;
    getProduct: (productId: string) => Promise<Product>;
    getAllProducts: () => Promise<Product[]>;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    owner: string;
    status: string;
}