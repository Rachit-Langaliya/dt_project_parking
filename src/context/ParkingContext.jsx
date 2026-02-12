import React, { createContext, useContext, useState, useEffect } from 'react';
import { startOfHour, addHours, isBefore, format } from 'date-fns';

const ParkingContext = createContext();

export const useParking = () => useContext(ParkingContext);

const TOTAL_SLOTS = 24;

const INITIAL_SLOTS = Array.from({ length: TOTAL_SLOTS }, (_, i) => ({
    id: i + 1,
    status: 'available', // available, occupied, booked
    vehicleNumber: null,
    entryTime: null,
    bookingId: null,
    bookingExpiry: null,
}));

export const ParkingProvider = ({ children }) => {
    const [slots, setSlots] = useState(() => {
        const saved = localStorage.getItem('parking_slots');
        return saved ? JSON.parse(saved) : INITIAL_SLOTS;
    });

    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('parking_history');
        return saved ? JSON.parse(saved) : [];
    });

    const [features, setFeatures] = useState(() => {
        const saved = localStorage.getItem('parking_features');
        return saved ? JSON.parse(saved) : {
            preBooking: true,
            payments: true,
            analytics: true
        };
    });

    const [revenue, setRevenue] = useState(() => {
        const saved = localStorage.getItem('parking_revenue');
        return saved ? JSON.parse(saved) : 0;
    });

    useEffect(() => {
        localStorage.setItem('parking_slots', JSON.stringify(slots));
    }, [slots]);

    useEffect(() => {
        localStorage.setItem('parking_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        localStorage.setItem('parking_features', JSON.stringify(features));
    }, [features]);

    useEffect(() => {
        localStorage.setItem('parking_revenue', JSON.stringify(revenue));
    }, [revenue]);

    // Check for expired bookings
    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setSlots(prevSlots => prevSlots.map(slot => {
                if (slot.status === 'booked' && slot.bookingExpiry && isBefore(new Date(slot.bookingExpiry), now)) {
                    return { ...slot, status: 'available', bookingExpiry: null, bookingId: null, vehicleNumber: null };
                }
                return slot;
            }));
        }, 10000); // Check every 10 seconds
        return () => clearInterval(interval);
    }, []);

    const parkVehicle = (vehicleNumber, slotId) => {
        const slotIndex = slots.findIndex(s => s.id === slotId);
        if (slotIndex === -1 || slots[slotIndex].status === 'occupied') return false;

        // If it was booked, check if vehicle matches (simplified logic: any vehicle can take booked slot if guard allows, but let's assume guard verifies)

        const newSlots = [...slots];
        newSlots[slotIndex] = {
            ...newSlots[slotIndex],
            status: 'occupied',
            vehicleNumber,
            entryTime: new Date().toISOString(),
            bookingExpiry: null // Clear expiry if it was booked
        };
        setSlots(newSlots);
        return true;
    };

    const removeVehicle = (slotId) => {
        const slot = slots.find(s => s.id === slotId);
        if (!slot || slot.status !== 'occupied') return null;

        const exitTime = new Date();
        const entryTime = new Date(slot.entryTime);
        const durationHours = Math.max(1, Math.ceil((exitTime - entryTime) / (1000 * 60 * 60)));
        const amount = durationHours * 10; // $10 per hour

        const record = {
            id: Date.now(),
            vehicleNumber: slot.vehicleNumber,
            slotId,
            entryTime: slot.entryTime,
            exitTime: exitTime.toISOString(),
            amount
        };

        setHistory(prev => [record, ...prev]);
        setRevenue(prev => prev + amount);

        const newSlots = [...slots];
        const index = slots.findIndex(s => s.id === slotId);
        newSlots[index] = {
            ...newSlots[index],
            status: 'available',
            vehicleNumber: null,
            entryTime: null
        };
        setSlots(newSlots);

        return record;
    };

    const bookSlot = (slotId, durationHours = 1) => {
        if (!features.preBooking) return false;

        const index = slots.findIndex(s => s.id === slotId);
        if (index === -1 || slots[index].status !== 'available') return false;

        const newSlots = [...slots];
        newSlots[index] = {
            ...newSlots[index],
            status: 'booked',
            bookingExpiry: addHours(new Date(), durationHours).toISOString(),
            bookingId: Math.random().toString(36).substr(2, 9)
        };
        setSlots(newSlots);
        return newSlots[index];
    };

    const toggleFeature = (feature) => {
        setFeatures(prev => ({ ...prev, [feature]: !prev[feature] }));
    };

    const resetSystem = () => {
        setSlots(INITIAL_SLOTS);
        setHistory([]);
        setRevenue(0);
    };

    return (
        <ParkingContext.Provider value={{
            slots,
            history,
            features,
            revenue,
            parkVehicle,
            removeVehicle,
            bookSlot,
            toggleFeature,
            resetSystem
        }}>
            {children}
        </ParkingContext.Provider>
    );
};
