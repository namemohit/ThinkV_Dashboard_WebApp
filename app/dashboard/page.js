'use client';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
    const [stats, setStats] = useState({
        projects: 0,
        messages: 0,
        network: 0
    });

    // Simulate loading data
    useEffect(() => {
        const timer = setTimeout(() => {
            setStats({
                projects: 4,
                messages: 12,
                network: 156
            });
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="skeleton-page" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div className="skeleton-header">
                <h1 className="skeleton-title">Welcome to ThinkSuite</h1>
                <p className="skeleton-desc">Your central hub for managing your network, projects, and communications.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Active Projects</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0f172a' }}>{stats.projects || '-'}</div>
                </div>

                <div style={{ backgroundColor: '#fdf4ff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #fae8ff' }}>
                    <h3 style={{ color: '#a21caf', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Unread Messages</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#701a75' }}>{stats.messages || '-'}</div>
                </div>

                <div style={{ backgroundColor: '#f0fdf4', padding: '1.5rem', borderRadius: '12px', border: '1px solid #dcfce7' }}>
                    <h3 style={{ color: '#166534', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Network Connections</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#14532d' }}>{stats.network || '-'}</div>
                </div>
            </div>

            <div className="skeleton-grid">
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2 className="skeleton-title" style={{ fontSize: '1.25rem' }}>Recent Activity</h2>
                <div style={{ marginTop: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{ padding: '1rem', borderBottom: i !== 3 ? '1px solid #e5e7eb' : 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f3f4f6' }}></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ height: '16px', width: '60%', backgroundColor: '#f3f4f6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                <div style={{ height: '12px', width: '40%', backgroundColor: '#f3f4f6', borderRadius: '4px' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
