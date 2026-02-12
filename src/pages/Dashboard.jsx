import React, { useState, useEffect } from 'react';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import { Car, Clock, AlertCircle } from 'lucide-react';
import { formatDistanceToNow, differenceInSeconds } from 'date-fns';
import './Dashboard.css';

const Countdown = ({ expiry }) => {
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const end = new Date(expiry);
            const diff = differenceInSeconds(end, now);

            if (diff <= 0) {
                setTimeLeft('Expired');
                clearInterval(timer);
            } else {
                const m = Math.floor(diff / 60);
                const s = diff % 60;
                setTimeLeft(`${m}:${s.toString().padStart(2, '0')}`);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [expiry]);

    return <span className="countdown-text">{timeLeft}</span>;
};

const Dashboard = () => {
    const { slots, features } = useParking();
    const { user } = useAuth();

    const total = slots.length;
    const occupied = slots.filter(s => s.status === 'occupied').length;
    const booked = slots.filter(s => s.status === 'booked').length;
    const available = total - occupied - booked;

    return (
        <div className="dashboard animate-fade-in">
            <div className="stats-container">
                <div className="stat-card glass-card">
                    <div className="stat-icon available">P</div>
                    <div className="stat-info">
                        <h3>Available</h3>
                        <p>{available}</p>
                    </div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon occupied"><Car size={24} /></div>
                    <div className="stat-info">
                        <h3>Occupied</h3>
                        <p>{occupied}</p>
                    </div>
                </div>
                {features.preBooking && (
                    <div className="stat-card glass-card">
                        <div className="stat-icon booked"><Clock size={24} /></div>
                        <div className="stat-info">
                            <h3>Reserved</h3>
                            <p>{booked}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="slots-grid-wrapper glass-panel">
                <h2 className="section-title">Parking Overview - Level 1</h2>
                <div className="slots-grid">
                    {slots.map(slot => (
                        <div
                            key={slot.id}
                            className={`slot ${slot.status}`}
                            title={`Slot ${slot.id}`}
                        >
                            <div className="slot-id">#{slot.id}</div>
                            {slot.status === 'occupied' && (
                                <div className="slot-vehicle">
                                    <Car className="car-icon text-white" size={32} />
                                    <span className="vehicle-number">{slot.vehicleNumber}</span>
                                    <span className="time-elapsed">
                                        {slot.entryTime && formatDistanceToNow(new Date(slot.entryTime), { addSuffix: false })}
                                    </span>
                                </div>
                            )}
                            {slot.status === 'booked' && (
                                <div className="slot-booked">
                                    <Clock className="text-blue-500" size={32} />
                                    <span className="booked-label">Booked</span>
                                    <Countdown expiry={slot.bookingExpiry} />
                                </div>
                            )}
                            {slot.status === 'available' && (
                                <div className="slot-available">
                                    <span className="free-text">Free</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
