export default function EventsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Events & Passes</h1>
                <p className="skeleton-desc">Upcoming virtual events and your access passes.</p>
            </div>
            <div className="skeleton-grid">
                {[1, 2].map(i => <div key={i} className="skeleton-card" style={{ height: '280px' }}></div>)}
            </div>
        </div>
    );
}
