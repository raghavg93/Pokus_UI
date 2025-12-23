import React, { useState } from 'react';
import { Phone, ArrowRight, Check, Shield, Smartphone, Sparkles, Clock } from 'lucide-react';
import './InboundSetupScreen.css';

const InboundSetupScreen = ({ onNavigate }) => {
    const assistantNumber = "15550109999"; // Clean number for tel link
    const displayNumber = "+1 (555) 010-9999";
    const activationCode = `*67${assistantNumber}`;

    return (
        <div className="inbound-setup-screen">
            <header className="setup-header fade-in-up">
                <h1>Activate Your AI Receptionist</h1>
                <p>I'll handle missed calls, screen spam, and take messages 24/7.</p>
            </header>

            {/* Benefits List */}
            <div className="benefits-list fade-in-up delay-100">
                <div className="benefit-item">
                    <div className="benefit-icon">
                        <Shield size={18} />
                    </div>
                    <span>Blocks Spam</span>
                </div>
                <div className="benefit-item">
                    <div className="benefit-icon">
                        <Sparkles size={18} />
                    </div>
                    <span>Smart Notes</span>
                </div>
                <div className="benefit-item">
                    <div className="benefit-icon">
                        <Clock size={18} />
                    </div>
                    <span>24/7 Active</span>
                </div>
            </div>

            {/* CSS Animation Demo */}
            <div className="demo-container fade-in-up delay-200">
                <div className="demo-scene">
                    <div className="demo-phone user-phone">
                        <Smartphone size={24} />
                        <span className="demo-label">You</span>
                    </div>
                    <div className="demo-path">
                        <div className="call-dot"></div>
                        <div className="call-dot"></div>
                        <div className="call-dot"></div>
                    </div>
                    <div className="demo-phone ai-phone">
                        <div className="ai-avatar">
                            <div className="ai-core"></div>
                        </div>
                        <span className="demo-label">Pokus</span>
                    </div>
                </div>
                <div className="demo-caption">
                    <span className="caption-text">I answer when you can't</span>
                </div>
            </div>

            <div className="action-card fade-in-up delay-300">
                <h3>One-Tap Setup</h3>
                <p>Tap below to pre-fill the activation code on your phone.</p>

                <a href={`tel:${activationCode}`} className="activate-btn-primary">
                    <Phone size={20} />
                    <span>Activate Now</span>
                </a>

                <div className="manual-code">
                    <span>Or dial <strong>{activationCode}</strong> manually</span>
                </div>
            </div>

            <div className="setup-footer fade-in-up delay-400">
                <button className="confirm-btn" onClick={() => onNavigate('home')}>
                    <span>I've finished setup</span>
                    <ArrowRight size={20} />
                </button>
                <button className="skip-link" onClick={() => onNavigate('home')}>
                    I'll do this later
                </button>
            </div>
        </div>
    );
};

export default InboundSetupScreen;
