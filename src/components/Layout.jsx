import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, User, Settings, LogOut, Bell, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const Layout = ({ children, title }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [showNotifications, setShowNotifications] = useState(false);

    const isActive = (path) => location.pathname === path;

    // Mock Notifications
    const notifications = [
        { id: 1, title: 'Document Verified', msg: 'Your PAN card has been verified successfully.', time: '2h ago', unread: true },
        { id: 2, title: 'Meeting Scheduled', msg: 'Physical verification via Agent postponed to tomorrow.', time: '1d ago', unread: false },
    ];

    return (
        <div className="app-layout">
            {/* Sidebar */}
            <aside className="app-sidebar">
                <div className="sidebar-header">
                    <div style={{ width: 24, height: 24, background: 'var(--color-primary)', borderRadius: 4 }}></div>
                    <span className="brand-name">Zen One</span>
                </div>

                <nav className="sidebar-nav">
                    <Link to="/dashboard" className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </Link>
                    <Link to="/apply" className={`nav-item ${isActive('/apply') ? 'active' : ''}`}>
                        <FileText size={20} />
                        <span>Applications</span>
                    </Link>
                    <div className="nav-item">
                        <User size={20} />
                        <span>Profile</span>
                    </div>
                    <div className="nav-item">
                        <Settings size={20} />
                        <span>Settings</span>
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={logout} className="nav-item css-logout">
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                    <div className="user-mini-profile">
                        <div className="avatar">{user?.name?.charAt(0)}</div>
                        <div className="user-info">
                            <span className="name">{user?.name}</span>
                            <span className="email">{user?.email}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="app-main">
                <header className="page-header flex justify-between items-center">
                    <h1 className="page-title">{title}</h1>

                    {/* Notifications */}
                    <div style={{ position: 'relative' }}>
                        <button
                            className="btn-ghost"
                            style={{ padding: 8, borderRadius: '50%', position: 'relative' }}
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <Bell size={20} />
                            <span style={{
                                position: 'absolute', top: 6, right: 8, width: 8, height: 8,
                                backgroundColor: 'var(--status-error-text)', borderRadius: '50%', border: '1px solid white'
                            }}></span>
                        </button>

                        {showNotifications && (
                            <div style={{
                                position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 320,
                                backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)',
                                boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)',
                                zIndex: 50, overflow: 'hidden'
                            }}>
                                <div className="flex justify-between items-center p-3 border-b border-subtle bg-subtle">
                                    <span className="text-sm font-semibold">Notifications</span>
                                    <button onClick={() => setShowNotifications(false)}><X size={16} /></button>
                                </div>
                                <div>
                                    {notifications.map(n => (
                                        <div key={n.id} style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium" style={{ color: n.unread ? 'var(--color-primary)' : 'inherit' }}>{n.title}</span>
                                                <span className="text-xs text-secondary">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-secondary">{n.msg}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-2 text-center text-xs text-accent font-medium cursor-pointer hover:bg-subtle">
                                    View All
                                </div>
                            </div>
                        )}
                    </div>
                </header>
                <div className="page-content">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
