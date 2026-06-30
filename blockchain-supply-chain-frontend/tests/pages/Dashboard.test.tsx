import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import Dashboard from '../../src/pages/Dashboard';

vi.mock('../../src/services/blockchain/supplyChain', () => ({
  getProducts: vi.fn(),
}));

import { getProducts } from '../../src/services/blockchain/supplyChain';

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders Dashboard component', async () => {
    (getProducts as any).mockResolvedValue([]);
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(getProducts).toHaveBeenCalled();
    });

    const headingElement = screen.getByRole('heading', { name: /Dashboard/i });
    expect(headingElement).toBeInTheDocument();
  });

  test('displays the correct information', async () => {
    (getProducts as any).mockResolvedValue([]);
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(getProducts).toHaveBeenCalled();
    });

    const infoElement = screen.getByText(/Overview of your supply chain operations/i);
    expect(infoElement).toBeInTheDocument();
  });
});