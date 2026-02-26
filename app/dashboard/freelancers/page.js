export default function FreelancersPage() {
    return (
        <div className="skeleton-page">
            <div className="skeleton-header">
                <h1 className="skeleton-title">Freelancers</h1>
                <p className="skeleton-desc">Discover and connect with top freelance talent.</p>
            </div>
            <div className="skeleton-grid">
                {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
        </div>
    );
}
