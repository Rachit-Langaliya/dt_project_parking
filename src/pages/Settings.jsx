import React from 'react';
import { useParking } from '../context/ParkingContext';
import { ToggleLeft, ToggleRight, Trash2 } from 'lucide-react';
import './Settings.css';

const Settings = () => {
    const { features, toggleFeature, resetSystem } = useParking();

    return (
        <div className="settings-page animate-fade-in">
            <h2 className="page-title">System Configuration</h2>

            <div className="settings-grid">
                <div className="settings-card glass-panel">
                    <h3>Feature Toggles</h3>
                    <p className="description">Enable or disable specific modules of the application.</p>

                    <div className="toggles-list">
                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Pre-Booking System</span>
                                <span className="toggle-desc">Allow users to reserve slots in advance</span>
                            </div>
                            <button className="toggle-btn" onClick={() => toggleFeature('preBooking')}>
                                {features.preBooking ? <ToggleRight size={40} className="on" /> : <ToggleLeft size={40} className="off" />}
                            </button>
                        </div>

                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Payment Gateway Simulation</span>
                                <span className="toggle-desc">Show payment processing UI</span>
                            </div>
                            <button className="toggle-btn" onClick={() => toggleFeature('payments')}>
                                {features.payments ? <ToggleRight size={40} className="on" /> : <ToggleLeft size={40} className="off" />}
                            </button>
                        </div>

                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Analytics Dashboard</span>
                                <span className="toggle-desc">Track revenue and occupancy stats</span>
                            </div>
                            <button className="toggle-btn" onClick={() => toggleFeature('analytics')}>
                                {features.analytics ? <ToggleRight size={40} className="on" /> : <ToggleLeft size={40} className="off" />}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="settings-card glass-panel danger-zone">
                    <h3>Danger Zone</h3>
                    <p className="description">Irreversible actions for system maintenance.</p>

                    <button className="btn btn-danger" onClick={() => {
                        if (window.confirm('Are you sure? This will wipe all data.')) resetSystem();
                    }}>
                        <Trash2 size={18} /> Reset System Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
