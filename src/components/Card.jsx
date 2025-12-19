import React from 'react';

const Card = ({ children, className = '', title, action }) => {
    return (
        <div
            style={{
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-subtle)',
                padding: 'var(--space-6)',
            }}
            className={className}
        >
            {(title || action) && (
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-4)' }}>
                    {title && <h3 className="text-lg font-medium">{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            {children}
        </div>
    );
};

export default Card;
