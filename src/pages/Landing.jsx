import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, UserCheck, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import './Landing.css';

const Landing = () => {
    return (
        <div className="landing-page">
            {/* Navigation */}
            <header className="nav-header">
                <div className="container flex justify-between items-center">
                    <div className="logo flex items-center gap-2">
                        <div style={{ width: 24, height: 24, background: 'var(--color-primary)', borderRadius: 4 }}></div>
                        <span style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Zen One Credit</span>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/login">
                            <Button variant="ghost">Login</Button>
                        </Link>
                        <Link to="/login?mode=signup">
                            <Button>Get Started</Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="landing-hero">
                <div className="container">
                    <h1 className="hero-title">
                        Private Credit for the <br />
                        <span style={{ color: 'var(--text-secondary)' }}>Driven & Professional</span>
                    </h1>
                    <p className="hero-subtitle">
                        Structured private loans from <strong>₹10 Lakhs to ₹5 Crores</strong>.
                        Manual verification, transparent terms, and tailored for high-intent individuals.
                    </p>

                    <div className="flex justify-center gap-4">
                        <Link to="/login?mode=signup">
                            <Button size="lg" className="gap-2">
                                Check Eligibility <ChevronRight size={20} />
                            </Button>
                        </Link>
                    </div>

                    <div className="trust-badge-row">
                        <div className="trust-badge">
                            <ShieldCheck size={20} color="var(--color-primary)" />
                            <span>Secure Manual Verification</span>
                        </div>
                        <div className="trust-badge">
                            <UserCheck size={20} color="var(--color-primary)" />
                            <span>Physical Verification Only</span>
                        </div>
                        <div className="trust-badge">
                            <Briefcase size={20} color="var(--color-primary)" />
                            <span>For Professionals & SME</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-process">
                <div className="container">
                    <h2 className="section-title">Transparent Verification Process</h2>
                    <div className="process-grid">
                        <ProcessStep
                            number="01"
                            title="Application & KYC"
                            description="Submit your details and financial documents securely. No instant algorithmic rejections."
                        />
                        <ProcessStep
                            number="02"
                            title="Manual Review"
                            description="Our internal credit team reviews your profile personally to understand your context."
                        />
                        <ProcessStep
                            number="03"
                            title="Physical Verification"
                            description="A one-on-one meeting is scheduled to verify business and residence details."
                        />
                        <ProcessStep
                            number="04"
                            title="Disbursement"
                            description="Once approved, funds are readied for collection or transfer within 24 hours."
                        />
                    </div>
                </div>
            </section>

            {/* Transparency / Who For */}
            <section style={{ padding: 'var(--space-16) 0' }}>
                <div className="container">
                    <div className="flex flex-col items-center text-center">
                        <h2 className="section-title">Built for Trust, Not Speed</h2>
                        <p className="text-secondary" style={{ maxWidth: 700, margin: '0 auto', fontSize: '1.1rem' }}>
                            We are not a "5-minute loan" app. We are a private credit institution.
                            We take the time to verify you properly so we can offer larger amounts and better terms
                            to those who truly qualify.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Footer */}
            <section className="cta-banner">
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: 'var(--space-6)' }}>Ready to proceed?</h2>
                    <Link to="/login?mode=signup">
                        <Button variant="secondary" size="lg">Start Application</Button>
                    </Link>
                </div>
            </section>

            <footer style={{ padding: 'var(--space-8) 0', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
                <div className="container text-center text-sm text-secondary">
                    <p>© 2025 Zen One Credit. Private & Confidential.</p>
                </div>
            </footer>
        </div>
    );
};

const ProcessStep = ({ number, title, description }) => (
    <div className="process-step">
        <span className="process-number">STEP {number}</span>
        <h3 className="text-lg font-medium" style={{ margin: 'var(--space-2) 0' }}>{title}</h3>
        <p className="text-secondary text-sm">{description}</p>
    </div>
);

export default Landing;
