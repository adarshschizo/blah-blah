export type Product = {
    id: string | number;
    name: string;
    description: string;
    owner: string;
    status: string;
    quantity?: number;
    createdAt?: Date;
};