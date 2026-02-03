import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, UserPlus, User, Shield } from 'lucide-react';
import API from '../services/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('User');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Submitting registration:', { name, email, role });
        try {
            const { data } = await API.post('/auth/register', { name, email, password, role });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            console.error('Registration Error:', err);
            alert(err.response?.data?.message || 'Registration failed. Check connection.');
        }
    };

    return (
        <div className="fade-in" style={{ maxWidth: '440px', margin: '4rem auto', padding: '0 1rem' }}>
            <div className="glass-card" style={{ padding: '2.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ background: 'var(--gradient-primary)', width: '60px', height: '60px', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', boxShadow: '0 10px 20px var(--primary-glow)' }}>
                        <UserPlus color="white" size={30} />
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.5px' }}>Create Account</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Join SaaS Taskify to streamline your workflow</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ position: 'relative' }}>
                        <User size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '1.1rem' }} />
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="input-field"
                            style={{ paddingLeft: '3rem' }}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Mail size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '1.1rem' }} />
                        <input
                            type="email"
                            placeholder="Email address"
                            className="input-field"
                            style={{ paddingLeft: '3rem' }}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Lock size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '1.1rem' }} />
                        <input
                            type="password"
                            placeholder="Create password"
                            className="input-field"
                            style={{ paddingLeft: '3rem' }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Shield size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '1.1rem' }} />
                        <select
                            className="input-field"
                            style={{ paddingLeft: '3rem' }}
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="User">Standard User</option>
                            <option value="Admin">Administrator</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>
                        Get Started
                    </button>
                </form>
                <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '700' }}>Sign in instead</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
