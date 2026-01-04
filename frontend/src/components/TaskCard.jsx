import React from 'react';
import { Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

const TaskCard = ({ task, onUpdate, onDelete, isAdmin }) => {
    const getPriorityColor = (p) => {
        switch (p) {
            case 'High': return '#ef4444';
            case 'Medium': return '#f59e0b';
            default: return '#10b981';
        }
    };

    return (
        <div className="glass-card" style={{ marginBottom: '1.25rem', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.25rem' }}>{task.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '90%' }}>{task.description}</p>
                </div>
                <span className="badge" style={{ background: `${getPriorityColor(task.priority)}33`, color: getPriorityColor(task.priority), border: `1px solid ${getPriorityColor(task.priority)}66` }}>
                    {task.priority}
                </span>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '700', textTransform: 'uppercase' }}>
                        <Clock size={12} />
                        {task.status}
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)' }}>{task.projectProgress}%</span>
                </div>
                <div style={{ height: '8px', background: 'var(--background)', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{
                        width: `${task.projectProgress}%`,
                        height: '100%',
                        background: 'var(--gradient-primary)',
                        borderRadius: '10px',
                        boxShadow: '0 0 10px var(--primary-glow)'
                    }}></div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '28px', height: '28px', background: 'var(--surface-hover)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: '700' }}>
                        {task.assignedTo?.name ? task.assignedTo.name.charAt(0) : '?'}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{task.assignedTo?.name || 'Unassigned'}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <select
                        style={{
                            background: 'var(--surface-hover)',
                            color: 'white',
                            border: '1px solid var(--border)',
                            padding: '0.3rem 0.6rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                        value={task.status}
                        onChange={(e) => onUpdate(task._id, { status: e.target.value })}
                    >
                        <option value="Todo">Todo</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    {isAdmin && (
                        <button onClick={() => onDelete(task._id)} style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <AlertCircle size={18} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
