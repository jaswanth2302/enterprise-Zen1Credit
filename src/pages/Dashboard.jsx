import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusTimeline from '../components/StatusTimeline';
import { Clock, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Mock status derived from user application Status
    const hasApplication = user?.applicationStatus !== 'none';
    const status = user?.applicationStatus; // 'submitted', 'review', 'verification', 'approved'

    return (
        <Layout title="Dashboard">
            <div className="flex flex-col gap-6">

                {/* Welcome Section */}
                <div style={{ marginBottom: 'var(--space-4)' }}>
                    <h2 className="text-lg font-medium">Welcome back, {user?.name}</h2>
                    <p className="text-secondary">Here's what's happening with your credit profile.</p>
                </div>

                {/* Status Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>

                    {/* Main Action / Status Card */}
                    <Card
                        title={hasApplication ? "Application Status" : "Private Credit Access"}
                        className="flex-col"
                    >
                        {!hasApplication ? (
                            <div className="flex flex-col gap-4">
                                <p className="text-secondary">
                                    You are eligible to apply for unsecured private credit up to ₹5 Crores.
                                    Complete your profile to start the verification process.
                                </p>
                                <div className="flex gap-4 items-center">
                                    <div style={{
                                        width: '60px', height: '60px', borderRadius: '50%',
                                        background: 'var(--bg-app)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>0%</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">Profile Completeness</span>
                                        <span className="text-xs text-secondary">Complete to unlock application</span>
                                    </div>
                                </div>
                                <Button onClick={() => navigate('/apply')} className="w-full">
                                    Start New Application
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-6">
                                <div style={{
                                    padding: 'var(--space-3)',
                                    backgroundColor: 'var(--status-info-bg)',
                                    color: 'var(--status-info-text)',
                                    borderRadius: 'var(--radius-md)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-2)'
                                }}>
                                    <Clock size={20} />
                                    <span className="font-medium">Application In Review</span>
                                </div>

                                <StatusTimeline currentStatus={status || 'submitted'} />

                                <div className="flex justify-between items-center text-sm" style={{ marginTop: 'var(--space-2)' }}>
                                    <span className="text-secondary">Ref ID: #ZEN-{user?.id}-001</span>
                                </div>
                            </div>
                        )}
                    </Card>

                    {/* Quick Actions / Info */}
                    <Card title="Quick Actions">
                        <div className="flex flex-col gap-2">
                            <Button variant="ghost" className="justify-between" style={{ justifyContent: 'flex-start' }}>
                                <User size={18} /> Complete KYC
                            </Button>
                            <Button variant="ghost" className="justify-between" style={{ justifyContent: 'flex-start' }}>
                                <FileText size={18} /> Upload Income Proof
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Recent Activity (Empty for MVP) */}
                <h3 className="text-lg font-medium" style={{ marginTop: 'var(--space-8)' }}>Recent Activity</h3>
                <Card>
                    <div className="text-center py-8 text-secondary">
                        No recent activity to show.
                    </div>
                </Card>
            </div>
        </Layout>
    );
};

// Import Link manually as it was used in code
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

export default Dashboard;
