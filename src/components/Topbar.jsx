import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, Search, User } from 'lucide-react';
import './Topbar.css';

const Topbar = () => {
    const { user, login } = useAuth();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="topbar">
            <div className="search-bar">
                <Search size={18} className="search-icon" />
                <input type="text" placeholder="Search..." />
            </div>

            <div className="topbar-actions">
                <div className="time-display">
                    {currentTime.toLocaleTimeString()}
                </div>

                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                <div className="profile-menu">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <select
                        className="role-select"
                        value={user?.role || 'admin'}
                        onChange={(e) => login(e.target.value)}
                    >
                        <option value="admin">Admin</option>
                        <option value="guard">Security Guard</option>
                        <option value="user">Public User</option>
                    </select>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
