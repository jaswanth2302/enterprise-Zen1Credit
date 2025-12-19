import React from 'react';
import { Check } from 'lucide-react';
import './Stepper.css';

const Stepper = ({ steps, currentStep }) => {
    return (
        <div className="stepper-container">
            {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                const isPending = index > currentStep;

                return (
                    <div key={index} className="stepper-item">
                        {/* Connector Line */}
                        {index !== 0 && (
                            <div className={`stepper-line ${isCompleted || isCurrent ? 'active' : ''}`} />
                        )}

                        {/* Step Content */}
                        <div className="stepper-content">
                            <div
                                className={`stepper-circle ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                            >
                                {isCompleted ? <Check size={16} /> : <span>{index + 1}</span>}
                            </div>
                            <span className={`stepper-label ${isCurrent ? 'active' : ''}`}>
                                {step}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Stepper;
