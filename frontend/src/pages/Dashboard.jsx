import React, { useEffect, useState } from 'react';
import API from '../services/api';
import AnalyticsDash from '../components/AnalyticsDash';

const Dashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const { data } = await API.get('/tasks/analytics');
                setAnalytics(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div style={{ padding: '2rem' }}>Loading Dashboard...</div>;

    return (
        <div className="fade-in" style={{ padding: '2rem 0' }}>
            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Project Overview</h1>
                <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Monitor your team's performance and task distribution.</p>
            </div>
            <AnalyticsDash data={analytics} />
        </div>
    );
};

export default Dashboard;
