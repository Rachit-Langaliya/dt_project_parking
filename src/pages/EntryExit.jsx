import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { Car, LogOut, Plus } from 'lucide-react';
import { format } from 'date-fns';
import './EntryExit.css';

const EntryExit = () => {
    const { slots, parkVehicle, removeVehicle, history } = useParking();
    const [plate, setPlate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleEntry = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!plate) {
            setError('Please enter a vehicle number.');
            return;
        }

        // Find first available slot if not selected
        let slotId = selectedSlot ? parseInt(selectedSlot) : null;
        if (!slotId) {
            const available = slots.find(s => s.status === 'available');
            if (!available) {
                setError('No parking slots available!');
                return;
            }
            slotId = available.id;
        }

        const result = parkVehicle(plate.toUpperCase(), slotId);
        if (result) {
            setSuccess(`Vehicle ${plate.toUpperCase()} parked at Slot ${slotId}`);
            setPlate('');
            setSelectedSlot('');
        } else {
            setError('Failed to park vehicle. Slot might be occupied.');
        }
    };

    const handleExit = (slotId) => {
        const receipt = removeVehicle(slotId);
        if (receipt) {
            setSuccess(`Vehicle removed. Fee: $${receipt.amount}`);
        }
    };

    const occupiedSlots = slots.filter(s => s.status === 'occupied');
    const availableSlots = slots.filter(s => s.status === 'available');

    return (
        <div className="entry-exit-page animate-fade-in">
            <h2 className="page-title">Entry & Exit Management</h2>

            <div className="entry-grid">
                <div className="entry-form glass-panel">
                    <h3><Plus size={20} /> New Entry</h3>
                    <form onSubmit={handleEntry}>
                        <div className="form-group">
                            <label>Vehicle Number Plate</label>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="e.g. ABC-1234"
                                value={plate}
                                onChange={e => setPlate(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Assign Slot (Optional)</label>
                            <select
                                className="input-field"
                                value={selectedSlot}
                                onChange={e => setSelectedSlot(e.target.value)}
                            >
                                <option value="">Auto-Assign</option>
                                {availableSlots.map(s => (
                                    <option key={s.id} value={s.id}>Slot {s.id}</option>
                                ))}
                            </select>
                        </div>

                        {error && <div className="p-3 bg-red-500/20 text-red-200 rounded-lg text-sm">{error}</div>}
                        {success && <div className="p-3 bg-green-500/20 text-green-200 rounded-lg text-sm">{success}</div>}

                        <button type="submit" className="btn btn-primary w-full">
                            Park Vehicle
                        </button>
                    </form>
                </div>

                <div className="active-parking glass-panel">
                    <h3>Live Parking Status</h3>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Slot</th>
                                    <th>Vehicle</th>
                                    <th>Entry Time</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {occupiedSlots.length === 0 ? (
                                    <tr><td colSpan="4" className="text-center text-muted">No vehicles parked</td></tr>
                                ) : (
                                    occupiedSlots.map(slot => (
                                        <tr key={slot.id}>
                                            <td><span className="sc-tag">#{slot.id}</span></td>
                                            <td>{slot.vehicleNumber}</td>
                                            <td>{slot.entryTime && format(new Date(slot.entryTime), 'HH:mm')}</td>
                                            <td>
                                                <button
                                                    className="btn-icon-danger"
                                                    onClick={() => handleExit(slot.id)}
                                                    title="Process Exit"
                                                >
                                                    <LogOut size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EntryExit;
