export default function ProfilePage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">My Profile</h1>
                <p className="skeleton-desc">Manage your public presence and account details.</p>
            </div>
            <div className="skeleton-grid">
                <div className="skeleton-card" style={{ height: '240px' }}></div>
                <div className="skeleton-card" style={{ height: '240px' }}></div>
            </div>
        </div>
    );
}
