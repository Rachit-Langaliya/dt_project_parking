import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Car, BarChart3, Settings, CalendarClock, Shield } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { user } = useAuth();

    if (!user) return null;

    const navItems = [
        { to: '/', icon: <LayoutDashboard size={20} />, label: 'Overview', roles: ['admin', 'guard'] },
        { to: '/entry-exit', icon: <Car size={20} />, label: 'Entry/Exit', roles: ['admin', 'guard'] },
        { to: '/booking', icon: <CalendarClock size={20} />, label: 'Pre-Booking', roles: ['admin', 'user'] },
        { to: '/analytics', icon: <BarChart3 size={20} />, label: 'Analytics', roles: ['admin'] },
        { to: '/settings', icon: <Settings size={20} />, label: 'Settings', roles: ['admin'] },
    ];

    return (
        <aside className="sidebar-container glass-panel">
            <div className="sidebar-header">
                <div className="logo-icon">
                    <Car size={24} />
                </div>
                <h1 className="app-title">SmartPark</h1>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-label">Menu</div>

                {navItems.map((item) => {
                    if (!item.roles.includes(user.role)) return null;

                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label-text">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="user-card glass-card">
                    <div className="role-icon">
                        <Shield size={18} />
                    </div>
                    <div className="user-info">
                        <p className="role-label">Current Role</p>
                        <p className="role-name">{user.role}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
