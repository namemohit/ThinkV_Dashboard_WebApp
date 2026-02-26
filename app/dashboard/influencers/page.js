export default function InfluencersPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Influencers</h1>
                <p className="skeleton-desc">Amplify your brand with leading voices.</p>
            </div>
            <div className="skeleton-grid">
                {[1, 2, 3, 4].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
        </div>
    );
}
