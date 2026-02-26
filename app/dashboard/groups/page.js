export default function GroupsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Groups</h1>
                <p className="skeleton-desc">Communities and targeted collaboration circles.</p>
            </div>
            <div className="skeleton-grid">
                {[1, 2, 3].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
        </div>
    );
}
