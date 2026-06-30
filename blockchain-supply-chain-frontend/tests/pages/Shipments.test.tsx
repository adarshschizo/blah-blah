import { render, screen } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import Shipments from '../../src/pages/Shipments';

vi.mock('../../src/services/blockchain/supplyChain', () => ({
  getShipments: vi.fn(),
}));

import { getShipments } from '../../src/services/blockchain/supplyChain';

describe('Shipments', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('shows empty state when shipments API returns empty array', async () => {
    (getShipments as any).mockResolvedValue([]);

    render(<Shipments />);

    expect(await screen.findByText(/No shipment records found/i)).toBeInTheDocument();
  });

  test('shows error state when shipments fetch fails', async () => {
    (getShipments as any).mockRejectedValue(new Error('Shipments API unavailable'));

    render(<Shipments />);

    expect(await screen.findByText(/Shipments API unavailable/i)).toBeInTheDocument();
  });
});
