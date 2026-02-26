export default function NotificationsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Notifications</h1>
                <p className="skeleton-desc">Stay updated on activity.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[1, 2, 3, 4].map(i => <div key={i} className="skeleton-card" style={{ height: '80px' }}></div>)}
            </div>
        </div>
    );
}
