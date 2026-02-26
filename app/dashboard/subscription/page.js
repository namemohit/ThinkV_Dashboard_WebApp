export default function SubscriptionPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Subscription Plans</h1>
                <p className="skeleton-desc">Manage your billing and access tier.</p>
            </div>
            <div className="skeleton-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {[1, 2, 3].map(i => <div key={i} className="skeleton-card" style={{ height: '400px' }}></div>)}
            </div>
        </div>
    );
}
