export default function PostsPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Feed & Posts</h1>
                <p className="skeleton-desc">The latest updates from your network.</p>
            </div>
            <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {[1, 2, 3].map(i => <div key={i} className="skeleton-card" style={{ height: '300px' }}></div>)}
            </div>
        </div>
    );
}
