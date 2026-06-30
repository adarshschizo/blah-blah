import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
    return (
        <aside className="sidebar">
            <h2>📦 ChainTrack</h2>
            <nav>
                <ul>
                    <li>
                        <NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/products" className={({isActive}) => isActive ? 'active' : ''}>
                            Products
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/create-product" className={({isActive}) => isActive ? 'active' : ''}>
                            Create Product
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/shipments" className={({isActive}) => isActive ? 'active' : ''}>
                            Shipments
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/transfer-ownership" className={({isActive}) => isActive ? 'active' : ''}>
                            Transfer Ownership
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/verify" className={({isActive}) => isActive ? 'active' : ''}>
                            Verify Product
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/roles" className={({isActive}) => isActive ? 'active' : ''}>
                            Manage Roles
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;