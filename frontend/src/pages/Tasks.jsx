import React, { useEffect, useState } from 'react';
import API from '../services/api';
import TaskCard from '../components/TaskCard';
import { Layout, UserPlus, Plus } from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'Medium' });
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleUpdate = async (id, updates) => {
        try {
            await API.put(`/tasks/${id}`, updates);
            fetchTasks();
        } catch (err) {
            alert('Update failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await API.delete(`/tasks/${id}`);
                fetchTasks();
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await API.post('/tasks', newTask);
            setShowAddModal(false);
            setNewTask({ title: '', description: '', priority: 'Medium' });
            fetchTasks();
        } catch (err) {
            alert('Creation failed');
        }
    };

    if (loading) return <div style={{ padding: '2rem' }}>Loading Tasks...</div>;

    return (
        <div className="fade-in" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: '800', letterSpacing: '-1px', marginBottom: '0.25rem' }}>Task Board</h1>
                    <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Manage and track your team's tasks effectively.</p>
                </div>
                {userInfo.role === 'Admin' && (
                    <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                        <UserPlus size={18} /> Add New Task
                    </button>
                )}
            </div>

            {showAddModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(3, 7, 18, 0.85)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100, padding: '1rem' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '480px', padding: '2.5rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-0.5px' }}>Create New Task</h3>
                        <form onSubmit={handleCreate}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Design System Overhaul"
                                    className="input-field"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Description</label>
                                <textarea
                                    placeholder="Provide some details about this task..."
                                    className="input-field"
                                    style={{ height: '120px', resize: 'none' }}
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Priority Level</label>
                                <select
                                    className="input-field"
                                    value={newTask.priority}
                                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                >
                                    <option value="Low">Low Priority</option>
                                    <option value="Medium">Medium Priority</option>
                                    <option value="High">High Priority</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Create Task</button>
                                <button onClick={() => setShowAddModal(false)} type="button" className="btn" style={{ flex: 1, background: 'var(--surface-hover)', color: 'white' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1.5rem' }}>
                {tasks.length > 0 ? (
                    tasks.map(task => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            isAdmin={userInfo.role === 'Admin'}
                        />
                    ))
                ) : (
                    <div className="glass-card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
                            <Layout size={48} color="var(--text-secondary)" />
                        </div>
                        <h3 style={{ color: 'var(--text-secondary)' }}>No tasks found. Start by creating one!</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tasks;
