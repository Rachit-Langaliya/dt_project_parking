import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { CreditCard, Smartphone, CheckCircle, Loader } from 'lucide-react';
import './Booking.css';

const Booking = () => {
    const { slots, bookSlot, features } = useParking();
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [showPayment, setShowPayment] = useState(false);
    const [paymentStep, setPaymentStep] = useState('method'); // method, processing, success
    const [duration, setDuration] = useState(1);

    const availableSlots = slots.filter(s => s.status === 'available');

    const handleSlotSelect = (id) => {
        setSelectedSlot(id);
    };

    const handleBook = () => {
        if (!selectedSlot) return;
        if (features.payments) {
            setShowPayment(true);
            setPaymentStep('method');
        } else {
            // Direct booking if payments disabled
            bookSlot(selectedSlot, duration);
            alert(`Slot ${selectedSlot} booked successfully!`);
            setSelectedSlot(null);
        }
    };

    const processPayment = (method) => {
        setPaymentStep('processing');
        setTimeout(() => {
            setPaymentStep('success');
            setTimeout(() => {
                bookSlot(selectedSlot, duration);
                setShowPayment(false);
                setSelectedSlot(null);
            }, 2000);
        }, 2000); // Simulate network delay
    };

    if (!features.preBooking) {
        return (
            <div className="p-8 text-center text-gray-400">
                <h2>Pre-booking is currently disabled by the administrator.</h2>
            </div>
        );
    }

    return (
        <div className="booking-page animate-fade-in">
            <h2 className="page-title">Reserve a Spot</h2>

            <div className="booking-layout">
                <div className="slot-selection glass-panel">
                    <h3>1. Select a Slot</h3>
                    <div className="mini-grid">
                        {slots.map(slot => (
                            <button
                                key={slot.id}
                                className={`mini-slot ${slot.status} ${selectedSlot === slot.id ? 'selected' : ''}`}
                                disabled={slot.status !== 'available'}
                                onClick={() => handleSlotSelect(slot.id)}
                            >
                                {slot.id}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="booking-details glass-panel">
                    <h3>2. Booking Details</h3>
                    <div className="details-form">
                        <div className="form-group">
                            <label>Duration (Hours)</label>
                            <select
                                className="input-field"
                                value={duration}
                                onChange={(e) => setDuration(Number(e.target.value))}
                            >
                                {[1, 2, 3, 4, 5, 8, 12, 24].map(h => (
                                    <option key={h} value={h}>{h} Hour{h > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                        </div>

                        <div className="price-tag">
                            <span>Total:</span>
                            <span className="amount">${duration * 10}</span>
                        </div>

                        <button
                            className="btn btn-primary w-full"
                            disabled={!selectedSlot}
                            onClick={handleBook}
                        >
                            Proceed to Payment
                        </button>
                    </div>
                </div>
            </div>

            {showPayment && (
                <div className="modal-overlay">
                    <div className="payment-modal glass-panel animate-fade-in">
                        {paymentStep === 'method' && (
                            <>
                                <h3>Choose Payment Method</h3>
                                <div className="payment-options">
                                    <button className="payment-btn" onClick={() => processPayment('gpay')}>
                                        <Smartphone size={24} /> Google Pay
                                    </button>
                                    <button className="payment-btn" onClick={() => processPayment('phonepe')}>
                                        <Smartphone size={24} /> PhonePe / UPI
                                    </button>
                                    <button className="payment-btn" onClick={() => processPayment('card')}>
                                        <CreditCard size={24} /> Credit Card
                                    </button>
                                </div>
                                <button className="text-btn" onClick={() => setShowPayment(false)}>Cancel</button>
                            </>
                        )}

                        {paymentStep === 'processing' && (
                            <div className="processing-state">
                                <Loader className="spin" size={48} />
                                <p>Processing Payment...</p>
                            </div>
                        )}

                        {paymentStep === 'success' && (
                            <div className="success-state">
                                <CheckCircle className="text-green-500" size={48} />
                                <p>Payment Successful!</p>
                                <p className="sub-text">Booking confirmed for Slot {selectedSlot}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Booking;
