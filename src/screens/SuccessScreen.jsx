import React from 'react';
import { CheckCircle, Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import './SuccessScreen.css';

const SuccessScreen = ({ onNavigate }) => {
    return (
        <div className="success-screen">
            <div className="success-content">
                <div className="success-icon">
                    <CheckCircle size={64} color="#4ade80" />
                </div>
                <h1>Mission Accomplished</h1>
                <p className="success-subtitle">Dr. Smith's appointment is secured.</p>

                <div className="receipt-card">
                    <div className="receipt-header">
                        <h3>Appointment Details</h3>
                    </div>
                    <div className="receipt-row">
                        <div className="row-icon"><Calendar size={18} /></div>
                        <div className="row-text">
                            <span className="label">Date</span>
                            <span className="value">Tuesday, Oct 24</span>
                        </div>
                    </div>
                    <div className="receipt-row">
                        <div className="row-icon"><Clock size={18} /></div>
                        <div className="row-text">
                            <span className="label">Time</span>
                            <span className="value">2:00 PM</span>
                        </div>
                    </div>
                    <div className="receipt-row">
                        <div className="row-icon"><MapPin size={18} /></div>
                        <div className="row-text">
                            <span className="label">Location</span>
                            <span className="value">123 Medical Plaza, Suite 400</span>
                        </div>
                    </div>
                </div>

                <div className="loop-status">
                    <p>Loop Closed: <strong>Health Checkup</strong></p>
                    <div className="progress-bar">
                        <div className="progress-fill"></div>
                    </div>
                </div>
            </div>

            <button className="done-btn" onClick={() => onNavigate('home')}>
                <span>Done</span>
                <ArrowRight size={20} />
            </button>
        </div>
    );
};

export default SuccessScreen;
