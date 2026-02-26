export default function MessagesPage() {
    return (
        <div className="skeleton-page" style={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
            <div className="skeleton-header">
                <h1 className="skeleton-title">Messaging</h1>
                <p className="skeleton-desc">Your direct conversations.</p>
            </div>
            <div style={{ display: 'flex', flex: 1, gap: '2rem' }}>
                <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="skeleton-card" style={{ height: '60px' }}></div>)}
                </div>
                <div className="skeleton-card" style={{ flex: 1, height: '100%' }}></div>
            </div>
        </div>
    );
}
