export type ShipmentEvent = {
    id: string;
    timestamp: string;
    title: string;
    note?: string;
};

export type Shipment = {
    id: string;
    productId?: string;
    productName: string;
    from?: string;
    to?: string;
    origin?: string;
    dest?: string;
    status: string;
    shippedAt?: Date;
    deliveredAt?: Date;
    events?: ShipmentEvent[];
};