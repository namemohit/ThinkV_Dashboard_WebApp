export default function ProjectsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Projects</h1>
                <p className="skeleton-desc">Manage your ongoing and past collaborations.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[1, 2, 3].map(i => <div key={i} className="skeleton-card" style={{ height: '100px' }}></div>)}
            </div>
        </div>
    );
}
