'use client';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/lib/auth';
import './dashboard.css';

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <Link href="/dashboard" className="sidebar-logo">
                        Think<span>Virtual</span> <span style={{ fontSize: '0.8rem', color: '#8b8d98', fontWeight: 'normal' }}>Dashboard</span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-section-title">Overview</div>
                    <Link href="/dashboard" className={`sidebar-link ${pathname === '/dashboard' ? 'active' : ''}`}>
                        Home
                    </Link>
                    <Link href="/dashboard/profile" className={`sidebar-link ${pathname.includes('/profile') ? 'active' : ''}`}>
                        My Profile
                    </Link>

                    <div className="nav-section-title">Network</div>
                    <Link href="/dashboard/freelancers" className={`sidebar-link ${pathname.includes('/freelancers') ? 'active' : ''}`}>
                        Freelancers
                    </Link>
                    <Link href="/dashboard/consultants" className={`sidebar-link ${pathname.includes('/consultants') ? 'active' : ''}`}>
                        Consultants
                    </Link>
                    <Link href="/dashboard/influencers" className={`sidebar-link ${pathname.includes('/influencers') ? 'active' : ''}`}>
                        Influencers
                    </Link>

                    <div className="nav-section-title">Collaboration</div>
                    <Link href="/dashboard/projects" className={`sidebar-link ${pathname.includes('/projects') ? 'active' : ''}`}>
                        Projects
                    </Link>
                    <Link href="/dashboard/groups" className={`sidebar-link ${pathname.includes('/groups') ? 'active' : ''}`}>
                        Groups
                    </Link>
                    <Link href="/dashboard/events" className={`sidebar-link ${pathname.includes('/events') ? 'active' : ''}`}>
                        Events & Passes
                    </Link>

                    <div className="nav-section-title">Communication</div>
                    <Link href="/dashboard/posts" className={`sidebar-link ${pathname.includes('/posts') ? 'active' : ''}`}>
                        Feed & Posts
                    </Link>
                    <Link href="/dashboard/messages" className={`sidebar-link ${pathname.includes('/messages') ? 'active' : ''}`}>
                        Messaging
                    </Link>
                    <Link href="/dashboard/notifications" className={`sidebar-link ${pathname.includes('/notifications') ? 'active' : ''}`}>
                        Notifications
                    </Link>

                    <div className="nav-section-title">Account & Admin</div>
                    <Link href="/dashboard/subscription" className={`sidebar-link ${pathname.includes('/subscription') ? 'active' : ''}`}>
                        Subscription Plans
                    </Link>
                    <Link href="/dashboard/admin" className={`sidebar-link ${pathname.includes('/admin') ? 'active' : ''}`}>
                        Admin Settings
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="logout-btn">
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="header-title">
                        {pathname === '/dashboard' ? 'Dashboard Overview' :
                            pathname.split('/').pop().charAt(0).toUpperCase() + pathname.split('/').pop().slice(1)}
                    </div>
                    <div className="header-actions">
                        <div className="user-profile-menu">
                            <span style={{ fontSize: '0.9rem', color: 'var(--foreground)' }}>My Account</span>
                            <div className="user-avatar">
                                💬
                            </div>
                        </div>
                    </div>
                </header>

                <div className="dashboard-content">
                    {children}
                </div>
            </main>
        </div>
    );
}
