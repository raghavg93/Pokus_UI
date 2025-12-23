import React from 'react';
import butlerImg from '../assets/butler_blended.png';
import './Onboarding.css';

const Onboarding = ({ onComplete }) => {
    return (
        <div className="onboarding-screen">
            <div className="step-container welcome-step">
                <div className="illustration-container">
                    <img src={butlerImg} alt="Premium Butler" className="butler-image" />
                </div>
                <div className="step-content">
                    <h1>Meet Pokus,<br />your personal assistant.</h1>
                    <p className="subtitle">I'm here to handle your calls, tasks, and life.</p>
                    <button className="primary-btn" onClick={onComplete}>
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
