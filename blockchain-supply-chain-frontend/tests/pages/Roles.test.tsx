import { render, screen } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import Roles from '../../src/pages/Roles';

vi.mock('../../src/services/api', () => ({
  fetchRoles: vi.fn(),
  assignRole: vi.fn(),
}));

import { fetchRoles } from '../../src/services/api';

describe('Roles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('shows empty state when no role assignments are returned', async () => {
    (fetchRoles as any).mockResolvedValue([]);

    render(<Roles />);

    expect(await screen.findByText(/No role assignments found/i)).toBeInTheDocument();
  });

  test('shows error state when roles fetch fails', async () => {
    (fetchRoles as any).mockRejectedValue(new Error('Roles service unavailable'));

    render(<Roles />);

    expect(await screen.findByText(/Roles service unavailable/i)).toBeInTheDocument();
  });
});
