import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Stepper from '../components/Stepper';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, FileUp, Check } from 'lucide-react';

const LoanApplication = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(false);

    const steps = ['Loan Details', 'Personal Info', 'Documents', 'Review'];

    const [formData, setFormData] = useState({
        amount: 5000000, // 50 Lakhs
        purpose: '',
        tenure: 36, // 36 months
        fullName: user?.name || '',
        pan: '',
        dob: '',
        address: '',
        docs: {
            panCard: null,
            aadhaar: null,
            bankStatement: null
        }
    });

    const handleNext = () => {
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    };

    const handleBack = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 0));
    };

    const handleSubmit = async () => {
        setLoading(true);
        // Simulate API submission
        setTimeout(() => {
            updateProfile({ applicationStatus: 'submitted' });
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    // Render Step Content
    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className="flex flex-col gap-6">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Loan Amount</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="1000000"
                                    max="50000000"
                                    step="100000"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                                    className="w-full accent-slate-900"
                                    style={{ flex: 1 }}
                                />
                                <div className="text-xl font-bold font-mono text-primary whitespace-nowrap">
                                    {formatCurrency(formData.amount)}
                                </div>
                            </div>
                            <p className="text-xs text-secondary mt-1">Min: ₹10L - Max: ₹5Cr</p>
                        </div>

                        <Input
                            label="Purpose of Loan"
                            placeholder="Ex. Business Expansion, Property Purchase"
                            value={formData.purpose}
                            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                        />

                        <div>
                            <label className="text-sm font-medium mb-2 block">Tenure (Months): {formData.tenure}</label>
                            <input
                                type="range"
                                min="12"
                                max="60"
                                step="6"
                                value={formData.tenure}
                                onChange={(e) => setFormData({ ...formData, tenure: Number(e.target.value) })}
                                className="w-full accent-slate-900"
                            />
                            <div className="flex justify-between text-xs text-secondary mt-1">
                                <span>12 Months</span>
                                <span>60 Months</span>
                            </div>
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className="flex flex-col gap-4">
                        <Input
                            label="Full Name (as per PAN)"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                        <Input
                            label="Date of Birth"
                            type="date"
                            value={formData.dob}
                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        />
                        <Input
                            label="PAN Number"
                            placeholder="ABCDE1234F"
                            className="uppercase"
                            value={formData.pan}
                            onChange={(e) => setFormData({ ...formData, pan: e.target.value.toUpperCase() })}
                        />
                        <Input
                            label="Current Residential Address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        />
                    </div>
                );
            case 2:
                return (
                    <div className="flex flex-col gap-6">
                        <div className="p-4 bg-app rounded-md border border-subtle flex items-start gap-3">
                            <AlertCircle size={20} className="text-primary mt-1" />
                            <p className="text-sm text-secondary">
                                Please upload clear copies of your documents.
                                We manually verify each document against official records.
                            </p>
                        </div>

                        {['PAN Card', 'Aadhaar Card', 'Bank Statement (Last 6 Months)'].map((doc) => (
                            <div key={doc} className="flex flex-col gap-2">
                                <span className="text-sm font-medium">{doc}</span>
                                <div className="flex items-center gap-4">
                                    <label className="flex items-center gap-2 px-4 py-2 border border-subtle rounded-md bg-surface cursor-pointer hover:bg-subtle transition-colors">
                                        <FileUp size={16} />
                                        <span className="text-sm">Choose File</span>
                                        <input type="file" className="hidden" />
                                    </label>
                                    <span className="text-sm text-secondary italic">No file chosen</span>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            case 3:
                return (
                    <div className="flex flex-col gap-6">
                        <h3 className="font-medium text-lg">Application Summary</h3>

                        <div className="bg-subtle p-4 rounded-md space-y-3">
                            <div className="flex justify-between">
                                <span className="text-secondary text-sm">Loan Amount</span>
                                <span className="font-medium">{formatCurrency(formData.amount)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-secondary text-sm">Tenure</span>
                                <span className="font-medium">{formData.tenure} Months</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-secondary text-sm">Purpose</span>
                                <span className="font-medium">{formData.purpose || 'Not specified'}</span>
                            </div>
                            <hr className="border-subtle" />
                            <div className="flex justify-between">
                                <span className="text-secondary text-sm">Applicant</span>
                                <span className="font-medium">{formData.fullName}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-2">
                            <input type="checkbox" id="consent" className="mt-1" />
                            <label htmlFor="consent" className="text-sm text-secondary">
                                I hereby declare that the information provided is true and correct.
                                I authorize Zen One Credit to verify my documents and conduct physical verification
                                as part of the loan approval process.
                            </label>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    // If already submitted, show status instead of form
    if (user?.applicationStatus !== 'none') {
        return (
            <Layout title="Application Status">
                <Card className="text-center py-12">
                    <div className="w-16 h-16 bg-success-bg text-success-text rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={32} />
                    </div>
                    <h2 className="text-xl font-bold mb-2">Application Submitted</h2>
                    <p className="text-secondary mb-6 max-w-md mx-auto">
                        Your application for {formatCurrency(formData.amount)} has been received.
                        Our team is currently reviewing your details by hand.
                    </p>
                    <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
                </Card>
            </Layout>
        );
    }

    return (
        <Layout title="New Loan Application">
            <div className="max-w-2xl mx-auto">
                <Stepper steps={steps} currentStep={currentStep} />

                <Card className="min-h-[400px] flex flex-col">
                    <div className="flex-1">
                        {renderStepContent()}
                    </div>

                    <div className="flex justify-between mt-8 pt-6 border-t border-subtle">
                        <Button
                            variant="ghost"
                            onClick={handleBack}
                            disabled={currentStep === 0}
                        >
                            Back
                        </Button>

                        {currentStep === steps.length - 1 ? (
                            <Button onClick={handleSubmit} isLoading={loading}>
                                Submit Application
                            </Button>
                        ) : (
                            <Button onClick={handleNext}>
                                Continue
                            </Button>
                        )}
                    </div>
                </Card>
            </div>
        </Layout>
    );
};

export default LoanApplication;
