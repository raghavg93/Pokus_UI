import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, User } from 'lucide-react';
import './Onboarding.css';

const SignUpScreen = ({ onComplete }) => {
    const [step, setStep] = useState('signup'); // signup, permissions
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const handleSignupNext = (e) => {
        e.preventDefault();
        if (name.trim() && phone.trim()) {
            setStep('permissions');
        }
    };

    const handlePermissionsNext = () => {
        // In a real app, request permission here
        onComplete();
    };

    return (
        <div className="onboarding-screen">
            {step === 'signup' && (
                <div className="step-container signup-step fade-in-up">
                    <div className="step-header">
                        <h2>Let's get introduced</h2>
                        <p>I just need your name and number to get started.</p>
                    </div>
                    <form className="signup-form" onSubmit={handleSignupNext}>
                        <div className="input-group delay-100 fade-in-up">
                            <label>What should I call you?</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <div className="input-group delay-200 fade-in-up">
                            <label>Your Phone Number</label>
                            <div className="phone-input-wrapper">
                                <input
                                    type="tel"
                                    placeholder="(555) 000-0000"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`primary-btn delay-300 fade-in-up ${name && phone ? 'active' : ''}`}
                            disabled={!name || !phone}
                        >
                            Continue
                            <ArrowRight size={20} />
                        </button>
                    </form>
                </div>
            )}

            {step === 'permissions' && (
                <div className="step-container permissions-step fade-in-up">
                    <div className="permission-icon">
                        <MapPin size={56} color="white" />
                    </div>
                    <div className="step-content centered">
                        <h2>Enable Location</h2>
                        <p>To find local services like dry cleaners and grocers near you.</p>
                        <button className="primary-btn" onClick={handlePermissionsNext}>
                            Allow Location
                        </button>
                        <button className="text-btn" onClick={handlePermissionsNext}>
                            Skip for now
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SignUpScreen;
