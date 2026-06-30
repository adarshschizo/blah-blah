export type UserRole = 'admin' | 'manufacturer' | 'distributor' | 'retailer' | 'consumer';

export interface Role {
    id: number;
    name: UserRole;
    permissions: string[];
}