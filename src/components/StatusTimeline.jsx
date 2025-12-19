import React from 'react';
import { CheckCircle2, Clock, Circle } from 'lucide-react';
import './StatusTimeline.css';

const StatusTimeline = ({ currentStatus }) => {
    const steps = [
        { id: 'submitted', label: 'Application Submitted', date: 'Oct 24, 2025', description: 'Your application has been received securely.' },
        { id: 'review', label: 'Internal Team Review', date: 'In Progress', description: 'Our credit team is analyzing your profile manually.' },
        { id: 'physical_verification', label: 'Physical Verification', date: 'Pending', description: 'A field officer will visit your business/residence.' },
        { id: 'approved', label: 'Final Approval', date: '-', description: 'Loan agreement generated and ready for signing.' },
        { id: 'disbursed', label: 'Disbursement', date: '-', description: 'Funds transferred to your primary bank account.' }
    ];

    // Determine current step index based on status ID
    // For MVP, we map simple status strings to steps
    const statusMap = {
        'submitted': 1, // submitted is done (index 0), review is current (index 1)
        'review': 1,
        'verification': 2,
        'approved': 4
    };

    const activeIndex = statusMap[currentStatus] || 0;

    return (
        <div className="status-timeline">
            {steps.map((step, index) => {
                const isCompleted = index < activeIndex;
                const isCurrent = index === activeIndex;

                return (
                    <div key={step.id} className={`timeline-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                        <div className="timeline-marker">
                            {isCompleted ? (
                                <CheckCircle2 size={20} className="text-success" />
                            ) : isCurrent ? (
                                <Clock size={20} className="text-accent" />
                            ) : (
                                <Circle size={20} className="text-tertiary" />
                            )}
                            {index !== steps.length - 1 && <div className="timeline-connector" />}
                        </div>
                        <div className="timeline-content">
                            <div className="flex justify-between items-start">
                                <h4 className="timeline-title">{step.label}</h4>
                                <span className="timeline-date">{step.date}</span>
                            </div>
                            <p className="timeline-description">{step.description}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default StatusTimeline;
