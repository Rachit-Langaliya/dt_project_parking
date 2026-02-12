import React from 'react';
import { useParking } from '../context/ParkingContext';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import './Analytics.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const Analytics = () => {
    const { history, revenue, slots } = useParking();

    // Data Preparation
    const occupiedCount = slots.filter(s => s.status === 'occupied').length;
    const availableCount = slots.length - occupiedCount;

    const revenueData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Revenue ($)',
                data: [65, 59, 80, 81, 56, 55, 40], // Dummy data for trend
                backgroundColor: 'rgba(99, 102, 241, 0.5)',
                borderColor: '#6366f1',
                borderWidth: 1,
            },
        ],
    };

    const statusData = {
        labels: ['Available', 'Occupied', 'Booked'],
        datasets: [
            {
                data: [availableCount, occupiedCount, slots.filter(s => s.status === 'booked').length],
                backgroundColor: ['#22c55e', '#ef4444', '#3b82f6'],
                borderColor: ['#22c55e', '#ef4444', '#3b82f6'],
                borderWidth: 1,
            },
        ],
    };

    const peakHoursData = {
        labels: ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'],
        datasets: [
            {
                label: 'Vehicle Count',
                data: [12, 19, 3, 5, 2, 3, 10], // Dummy
                borderColor: '#ec4899',
                tension: 0.4
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'bottom', labels: { color: '#94a3b8' } },
            title: { display: false },
        },
        scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.1)' } },
            y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.1)' } }
        }
    };

    return (
        <div className="analytics-page animate-fade-in">
            <h2 className="page-title">Analytics Dashboard</h2>

            <div className="analytics-grid">
                <div className="analytics-card glass-panel col-span-2">
                    <h3>Weekly Revenue</h3>
                    <div className="chart-container">
                        <Bar data={revenueData} options={options} />
                    </div>
                </div>

                <div className="analytics-card glass-panel">
                    <h3>Current Occupancy</h3>
                    <div className="chart-container">
                        <Doughnut data={statusData} options={{ ...options, scales: {} }} />
                    </div>
                </div>

                <div className="analytics-card glass-panel col-span-3">
                    <h3>Peak Hours Activity</h3>
                    <div className="chart-container">
                        <Line data={peakHoursData} options={options} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
