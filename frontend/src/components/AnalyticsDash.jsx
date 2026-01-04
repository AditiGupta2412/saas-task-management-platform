import { Bar, Pie } from 'react-chartjs-2';
import { Layout, CheckCircle2, List, TrendingUp } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const AnalyticsDash = ({ data }) => {
    const barData = {
        labels: ['Todo', 'In Progress', 'Completed'],
        datasets: [
            {
                label: 'Tasks',
                data: [data.todoTasks, data.inProgressTasks, data.completedTasks],
                backgroundColor: ['#64748b', '#6366f1', '#10b981'],
                borderRadius: 8,
            },
        ],
    };

    const progressData = {
        labels: ['Progress', 'Remaining'],
        datasets: [
            {
                data: [data.averageProgress, 100 - data.averageProgress],
                backgroundColor: ['#6366f1', '#1e293b'],
                borderWidth: 0,
            },
        ],
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    <List size={20} color="var(--primary)" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Task Distribution</h3>
                </div>
                <div style={{ height: '220px', width: '100%' }}>
                    <Bar
                        data={barData}
                        options={{
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: {
                                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' } },
                                x: { grid: { display: false }, ticks: { color: '#9ca3af' } }
                            }
                        }}
                    />
                </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', alignSelf: 'start' }}>
                    <TrendingUp size={20} color="var(--primary)" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Project Progress</h3>
                </div>
                <div style={{ height: '180px', width: '180px', position: 'relative' }}>
                    <Pie
                        data={progressData}
                        options={{
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            cutout: '75%'
                        }}
                    />
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: '800' }}>{Math.round(data.averageProgress)}%</h2>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0, fontWeight: '600' }}>AVERAGE</p>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '1.5rem' }}>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--gradient-primary)', border: 'none' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.8rem', borderRadius: '1rem', display: 'flex' }}>
                        <CheckCircle2 color="white" size={28} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', margin: 0, lineHeight: 1, fontWeight: '800' }}>{data.completedTasks}</h1>
                        <p style={{ opacity: 0.8, fontSize: '0.85rem', fontWeight: '700' }}>Tasks Completed</p>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ background: 'var(--surface)', padding: '0.8rem', borderRadius: '1rem', display: 'flex' }}>
                        <Layout color="var(--primary)" size={28} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', margin: 0, lineHeight: 1, fontWeight: '800' }}>{data.totalTasks}</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '700' }}>Total Projects</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsDash;
