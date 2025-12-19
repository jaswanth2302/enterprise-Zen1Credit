import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { ArrowLeft } from 'lucide-react';

const Login = () => {
    const [searchParams] = useSearchParams();
    const isSignupInit = searchParams.get('mode') === 'signup';

    const [isSignup, setIsSignup] = useState(isSignupInit);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isSignup) {
                if (formData.password !== formData.confirmPassword) {
                    throw new Error("Passwords do not match");
                }
                await signup(formData);
            } else {
                await login(formData.email, formData.password);
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div style={{ width: '100%', maxWidth: '420px', padding: 'var(--space-4)' }}>

                <div style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
                    <div style={{ width: 40, height: 40, background: 'var(--color-primary)', borderRadius: 6, margin: '0 auto var(--space-4)' }}></div>
                    <h1 className="text-xl font-medium">{isSignup ? 'Create Account' : 'Welcome to Zen One'}</h1>
                    <p className="text-secondary text-sm">
                        {isSignup ? 'Start your application securely.' : 'Sign in to check your status.'}
                    </p>
                </div>

                <Card>
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div
                                style={{
                                    backgroundColor: 'var(--status-error-bg)',
                                    color: 'var(--status-error-text)',
                                    padding: 'var(--space-2) var(--space-4)',
                                    borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--text-sm)',
                                    marginBottom: 'var(--space-4)'
                                }}
                            >
                                {error}
                            </div>
                        )}

                        {isSignup && (
                            <Input
                                id="name"
                                label="Full Name"
                                placeholder="Ex. Amit Verma"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        )}

                        <Input
                            id="email"
                            label="Email Address"
                            type="email"
                            placeholder="name@company.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        {isSignup && (
                            <Input
                                id="phone"
                                label="Phone Number"
                                type="tel"
                                placeholder="+91 98765 43210"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        )}

                        <Input
                            id="password"
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        {isSignup && (
                            <Input
                                id="confirmPassword"
                                label="Confirm Password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        )}

                        <Button
                            type="submit"
                            className="w-full"
                            style={{ width: '100%', marginTop: 'var(--space-2)' }}
                            isLoading={loading}
                        >
                            {isSignup ? 'Create Account' : 'Sign In'}
                        </Button>
                    </form>
                </Card>

                <div className="text-center" style={{ marginTop: 'var(--space-6)' }}>
                    <p className="text-sm text-secondary">
                        {isSignup ? 'Already have an account?' : "Don't have an account yet?"}
                        <button
                            onClick={() => setIsSignup(!isSignup)}
                            style={{
                                color: 'var(--color-primary)',
                                fontWeight: 600,
                                marginLeft: 'var(--space-1)',
                                textDecoration: 'underline'
                            }}
                        >
                            {isSignup ? 'Sign In' : 'Sign Up'}
                        </button>
                    </p>

                    <div style={{ marginTop: 'var(--space-8)' }}>
                        <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="gap-2">
                            <ArrowLeft size={16} /> Back to Home
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
