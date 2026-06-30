import { useEffect, useState } from 'react';
import { assignRole, fetchRoles } from '../services/api';

type RoleRow = {
    id: string;
    address: string;
    role: string;
    status: string;
};

const Roles = () => {
    const [roles, setRoles] = useState<RoleRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [address, setAddress] = useState('');
    const [roleName, setRoleName] = useState('manufacturer');

    const loadRoles = async () => {
        try {
            setError(null);
            const data = await fetchRoles();
            if (!Array.isArray(data)) throw new Error('Invalid roles response');

            const normalized: RoleRow[] = data.map((row: any, index: number) => ({
                id: String(row.id ?? index),
                address: String(row.address ?? row.walletAddress ?? row.user ?? 'Unknown'),
                role: String(row.role ?? row.name ?? 'Unknown'),
                status: String(row.status ?? 'Active'),
            }));

            setRoles(normalized);
        } catch (err: any) {
            setError(err?.message || 'Failed to fetch role records');
            setRoles([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRoles();
    }, []);

    const handleAssignRole = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await assignRole({ address: address.trim(), role: roleName });
            setAddress('');
            await loadRoles();
        } catch (err: any) {
            setError(err?.message || 'Failed to assign role');
        }
    };

    return (
        <div>
            <div className="page-top-row">
                <h1>Role Based Access Control</h1>
                <form onSubmit={handleAssignRole} className="roles-form">
                    <input
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="0x..."
                        className="roles-address-input"
                        required
                    />
                    <select value={roleName} onChange={(e) => setRoleName(e.target.value)}>
                        <option value="manufacturer">Manufacturer</option>
                        <option value="distributor">Distributor</option>
                        <option value="retailer">Retailer</option>
                        <option value="consumer">Consumer</option>
                        <option value="admin">Admin</option>
                    </select>
                    <button type="submit" className="btn-primary">+ Assign Role</button>
                </form>
            </div>
            <p className="page-intro">
                Manage permissions and actors in the supply chain ecosystem.
            </p>
            {loading && <div className="loading-container">Loading role records...</div>}
            {error && <div className="error-message">{error}</div>}
            <div className="card">
                <table className="roles-table">
                    <thead>
                        <tr className="roles-header-row">
                            <th className="roles-cell">Address</th>
                            <th className="roles-cell">Role</th>
                            <th className="roles-cell">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roles.length === 0 && (
                            <tr>
                                <td className="roles-cell" colSpan={3}>No role assignments found.</td>
                            </tr>
                        )}
                        {roles.map((row, index) => (
                            <tr key={row.id} className={index === roles.length - 1 ? 'roles-row-last' : 'roles-row'}>
                                <td className="roles-cell mono">{row.address}</td>
                                <td className="roles-cell">{row.role}</td>
                                <td className="roles-cell"><span className="status-badge">{row.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default Roles;