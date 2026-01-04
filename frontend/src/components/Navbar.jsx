import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, LogOut, CheckSquare, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <nav className="glass-card" style={{
            margin: '1rem',
            position: 'sticky',
            top: '1rem',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.8rem 2rem',
            borderRadius: '1rem'
        }}>
            <Link to="/" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
                color: 'white',
                fontWeight: '800',
                fontSize: '1.4rem',
                letterSpacing: '-0.5px'
            }}>
                <div style={{ background: 'var(--gradient-primary)', padding: '0.5rem', borderRadius: '0.75rem', display: 'flex' }}>
                    <Layout size={22} color="white" />
                </div>
                SaaS Taskify
            </Link>

            {userInfo ? (
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: '600', transition: 'color 0.2s' }}>Dashboard</Link>
                        <Link to="/tasks" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: '600', transition: 'color 0.2s' }}>Tasks</Link>
                    </div>
                    <div style={{ width: '1px', height: '24px', background: 'var(--border)' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)', background: 'var(--surface)', padding: '0.4rem 0.8rem', borderRadius: '0.75rem' }}>
                        <UserIcon size={16} color="var(--primary)" />
                        <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{userInfo.name}</span>
                    </div>
                    <button onClick={handleLogout} className="btn" style={{ background: 'transparent', color: 'var(--error)', padding: '0.4rem', borderRadius: '0.5rem' }}>
                        <LogOut size={20} />
                    </button>
                </div>
            ) : (
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/login" className="btn" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Login</Link>
                    <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Register</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
