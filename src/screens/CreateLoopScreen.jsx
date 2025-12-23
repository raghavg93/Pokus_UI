import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Zap, Play, Check, ShoppingBag, Calendar, Mic, Clock, MapPin } from 'lucide-react';
import './CreateLoopScreen.css';

const CreateLoopScreen = ({ onNavigate, template }) => {
    const [step, setStep] = useState(template ? 1 : 1);
    const [selectedTrigger, setSelectedTrigger] = useState(template?.trigger || null);
    const [selectedAction, setSelectedAction] = useState(template?.action || null);

    const triggers = [
        { id: 'low_inventory', icon: <ShoppingBag size={24} />, title: 'Low Inventory', desc: 'When pantry items hit 20%' },
        { id: 'weekly_schedule', icon: <Calendar size={24} />, title: 'Weekly Schedule', desc: 'Every Monday at 9 AM' },
        { id: 'voice_command', icon: <Mic size={24} />, title: 'Voice Command', desc: '"Hey Pokus, restock"' },
        { id: 'location_arrival', icon: <MapPin size={24} />, title: 'On Arrival', desc: 'When I get home' },
    ];

    const actions = [
        { id: 'order_groceries', icon: <ShoppingBag size={24} />, title: 'Order Groceries', desc: 'Whole Foods Delivery' },
        { id: 'book_cleaner', icon: <Calendar size={24} />, title: 'Book Cleaner', desc: '2 hours, Standard Clean' },
        { id: 'schedule_call', icon: <Clock size={24} />, title: 'Schedule Call', desc: 'Find time in calendar' },
        { id: 'reserve_table', icon: <Utensils size={24} />, title: 'Reserve Table', desc: 'Dinner for 2' }, // Added for demo
    ];

    // Helper to find icon if not in list (for dynamic templates)
    const getTriggerTitle = (id) => triggers.find(t => t.id === id)?.title || id;
    const getActionTitle = (id) => actions.find(a => a.id === id)?.title || id;

    const handleNext = () => {
        if (step === 1 && selectedTrigger) setStep(2);
        if (step === 2 && selectedAction) setStep(3);
    };

    const handleActivate = () => {
        // Simulate saving
        setTimeout(() => {
            onNavigate('home');
        }, 500);
    };

    return (
        <div className="create-loop-screen">
            <header className="create-header">
                <button className="back-btn" onClick={() => step > 1 ? setStep(step - 1) : onNavigate('home')}>
                    <ArrowLeft size={24} />
                </button>
                <div className="progress-indicator">
                    <div className={`dot ${step >= 1 ? 'active' : ''}`}></div>
                    <div className={`line ${step >= 2 ? 'active' : ''}`}></div>
                    <div className={`dot ${step >= 2 ? 'active' : ''}`}></div>
                    <div className={`line ${step >= 3 ? 'active' : ''}`}></div>
                    <div className={`dot ${step >= 3 ? 'active' : ''}`}></div>
                </div>
                <div style={{ width: 40 }}></div> {/* Spacer */}
            </header>

            <div className="wizard-content">
                {step === 1 && (
                    <div className="step-container">
                        <h2>When should this happen?</h2>
                        <p className="step-subtitle">Choose a trigger to start the loop.</p>
                        <div className="options-grid">
                            {triggers.map(trigger => (
                                <div
                                    key={trigger.id}
                                    className={`option-card ${selectedTrigger === trigger.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedTrigger(trigger.id)}
                                >
                                    <div className="option-icon">{trigger.icon}</div>
                                    <h3>{trigger.title}</h3>
                                    <p>{trigger.desc}</p>
                                    {selectedTrigger === trigger.id && <div className="check-badge"><Check size={12} /></div>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-container">
                        <h2>What should Pokus do?</h2>
                        <p className="step-subtitle">Select the action to execute.</p>
                        <div className="options-grid">
                            {actions.map(action => (
                                <div
                                    key={action.id}
                                    className={`option-card ${selectedAction === action.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedAction(action.id)}
                                >
                                    <div className="option-icon">{action.icon}</div>
                                    <h3>{action.title}</h3>
                                    <p>{action.desc}</p>
                                    {selectedAction === action.id && <div className="check-badge"><Check size={12} /></div>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-container review">
                        <h2>Ready to Activate?</h2>
                        <p className="step-subtitle">Review your new habit loop.</p>

                        <div className="review-card">
                            <div className="review-step">
                                <div className="step-label">IF</div>
                                <div className="step-detail">
                                    <Zap size={20} color="#f97316" />
                                    <span>{getTriggerTitle(selectedTrigger)}</span>
                                </div>
                            </div>
                            <div className="review-connector">
                                <div className="connector-line"></div>
                                <div className="connector-arrow"></div>
                            </div>
                            <div className="review-step">
                                <div className="step-label">THEN</div>
                                <div className="step-detail">
                                    <Play size={20} color="#3b82f6" />
                                    <span>{getActionTitle(selectedAction)}</span>
                                </div>
                            </div>
                        </div>

                        <button className="activate-btn" onClick={handleActivate}>
                            Activate Loop
                        </button>
                    </div>
                )}
            </div>

            {step < 3 && (
                <button
                    className="next-btn"
                    disabled={step === 1 ? !selectedTrigger : !selectedAction}
                    onClick={handleNext}
                >
                    <span>Next</span>
                    <ArrowRight size={20} />
                </button>
            )}
        </div>
    );
};

// Need Utensils for the new action
function Utensils({ size }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>
    )
}

export default CreateLoopScreen;
