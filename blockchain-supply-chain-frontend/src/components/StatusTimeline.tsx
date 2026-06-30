import React from 'react';
import { ShipmentEvent } from '../types/shipment';

interface StatusTimelineProps {
    events: ShipmentEvent[];
}

const StatusTimeline: React.FC<StatusTimelineProps> = ({ events }) => {
    return (
        <div className="timeline">
            {events.map((event, index) => (
                <div
                    key={event.id}
                    className={`timeline-item ${index === events.length - 1 ? 'timeline-item-last' : ''}`}
                >
                    <div className="timeline-date">{event.timestamp}</div>
                    <h4 className="timeline-title">{event.title}</h4>
                    <p className="timeline-note">
                        {event.note || 'Status updated on ledger'}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default StatusTimeline;