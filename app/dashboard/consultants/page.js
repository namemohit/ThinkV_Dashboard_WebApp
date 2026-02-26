export default function ConsultantsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Consultants</h1>
                <p className="skeleton-desc">Expert advisors for your next big project.</p>
            </div>
            <div className="skeleton-grid">
                {[1, 2, 3, 4].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
        </div>
    );
}
