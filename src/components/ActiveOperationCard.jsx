import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import './ActiveOperationCard.css';

const ActiveOperationCard = ({ title, subtitle, status, type }) => {
    return (
        <div className="active-op-card">
            <div className="op-icon-wrapper">
                <div className="op-icon">
                    <Phone size={24} color="white" />
                </div>
                <div className="pulse-ring"></div>
            </div>

            <div className="op-content">
                <div className="op-header">
                    <h3>{title}</h3>
                    <span className="live-indicator">LIVE</span>
                </div>
                <p className="op-subtitle">{subtitle}</p>
                <p className="op-status">{status}</p>
            </div>

            <div className="op-action">
                <ArrowRight size={20} color="#a1a1aa" />
            </div>
        </div>
    );
};

export default ActiveOperationCard;
