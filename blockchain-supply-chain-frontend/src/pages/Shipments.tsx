import React, { useEffect, useState } from 'react';
import StatusTimeline from '../components/StatusTimeline';
import { getShipments } from '../services/blockchain/supplyChain';
import { Shipment, ShipmentEvent } from '../types/shipment';

const normalizeShipment = (row: any, index: number): Shipment => {
    const id = String(row.id ?? `SH-${index + 1}`);
    const history = Array.isArray(row.events) ? row.events : Array.isArray(row.history) ? row.history : [];

    const events: ShipmentEvent[] = history.length
        ? history.map((event: any, eventIndex: number) => ({
              id: String(event.id ?? `${id}-event-${eventIndex}`),
              timestamp: String(event.timestamp ?? event.date ?? event.time ?? 'Unknown time'),
              title: String(event.title ?? event.status ?? 'Status Updated'),
              note: event.note ? String(event.note) : undefined,
          }))
        : [{
              id: `${id}-status`,
              timestamp: String(row.updatedAt ?? row.timestamp ?? 'Unknown time'),
              title: String(row.status ?? 'Status Updated'),
              note: 'No event history provided by API',
          }];

    return {
        id,
        productName: String(row.productName ?? row.product ?? 'Unnamed Product'),
        status: String(row.status ?? 'In Transit'),
        origin: row.origin ? String(row.origin) : row.from ? String(row.from) : undefined,
        dest: row.dest ? String(row.dest) : row.to ? String(row.to) : undefined,
        events,
    };
};

const Shipments: React.FC = () => {
    const [shipments, setShipments] = useState<Shipment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadShipments = async () => {
            try {
                const data = await getShipments();
                if (Array.isArray(data)) {
                    setShipments(data.map(normalizeShipment));
                    return;
                }
                throw new Error('Shipment API response is invalid');
            } catch (err: any) {
                setError(err?.message || 'Could not load shipments from API');
                setShipments([]);
            } finally {
                setLoading(false);
            }
        };

        loadShipments();
    }, []);

    return (
        <div>
            <div className="page-top-row">
                <h1>Shipment Tracking</h1>
                <button className="btn-primary">+ Create Shipment</button>
            </div>

            {loading && <div className="loading-container">Loading shipments...</div>}
            {error && <div className="error-message">{error}</div>}
            
            {!loading && <div className="shipments-list">
                {shipments.length === 0 && <div className="card">No shipment records found.</div>}
                {shipments.map(shipment => (
                    <div key={shipment.id} className="card">
                        <div className="shipment-row">
                            <h3 className="shipment-title">{shipment.id} — {shipment.productName}</h3>
                            <span className={`status-badge ${shipment.status === 'In Transit' ? 'shipment-status-warning' : 'shipment-status-success'}`}>
                                {shipment.status}
                            </span>
                        </div>
                        <p className="shipment-route">From: <strong>{shipment.origin}</strong> → To: <strong>{shipment.dest}</strong></p>
                        
                        <div className="shipment-history">
                            <h4>Tracking History</h4>
                            <StatusTimeline events={shipment.events || []} />
                        </div>
                    </div>
                ))}
            </div>}
        </div>
    );
};

export default Shipments;