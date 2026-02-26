export default function AdminPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Admin Settings</h1>
                <p className="skeleton-desc">Platform administration and policies.</p>
            </div>
            <div className="skeleton-grid">
                <div className="skeleton-card" style={{ gridColumn: 'span 2' }}></div>
                <div className="skeleton-card"></div>
            </div>
        </div>
    );
}
