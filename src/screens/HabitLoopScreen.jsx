import React, { useState } from 'react';
import { ArrowLeft, Zap, Play, Gift, Settings, Check } from 'lucide-react';
import './HabitLoopScreen.css';

const HabitLoopScreen = ({ onNavigate }) => {
    const [isActive, setIsActive] = useState(true);

    return (
        <div className="habit-loop-screen">
            <header className="loop-header">
                <button className="back-btn" onClick={() => onNavigate('home')}>
                    <ArrowLeft size={24} />
                </button>
                <h1>Groceries Loop</h1>
                <button className="settings-btn">
                    <Settings size={24} />
                </button>
            </header>

            <div className="loop-status-toggle">
                <span>Status</span>
                <button
                    className={`toggle-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setIsActive(!isActive)}
                >
                    {isActive ? 'Active' : 'Paused'}
                </button>
            </div>

            <div className="loop-visualization">
                {/* Step 1: Trigger */}
                <div className="loop-step trigger">
                    <div className="step-icon">
                        <Zap size={24} />
                    </div>
                    <div className="step-content">
                        <span className="step-label">TRIGGER (MONITOR)</span>
                        <h3>Low Inventory</h3>
                        <p>Pokus monitors pantry staples via receipt scanning and usage patterns.</p>
                    </div>
                </div>

                <div className="step-connector"></div>

                {/* Step 2: Action */}
                <div className="loop-step action">
                    <div className="step-icon">
                        <Play size={24} />
                    </div>
                    <div className="step-content">
                        <span className="step-label">ACTION (EXECUTE)</span>
                        <h3>Order Restock</h3>
                        <p>Auto-order from Whole Foods when milk/eggs hit 20% level.</p>
                    </div>
                </div>

                <div className="step-connector"></div>

                {/* Step 3: Reward */}
                <div className="loop-step reward">
                    <div className="step-icon">
                        <Gift size={24} />
                    </div>
                    <div className="step-content">
                        <span className="step-label">REWARD (SUCCESS)</span>
                        <h3>Fridge Stocked</h3>
                        <p>Delivery scheduled for Friday 2 PM. Notification sent.</p>
                    </div>
                </div>
            </div>

            <div className="loop-metrics">
                <div className="metric-card">
                    <span className="metric-value">12</span>
                    <span className="metric-label">Loops Run</span>
                </div>
                <div className="metric-card">
                    <span className="metric-value">4.5h</span>
                    <span className="metric-label">Time Saved</span>
                </div>
            </div>

            <button className="save-btn" onClick={() => onNavigate('home')}>
                <Check size={20} />
                <span>Save Changes</span>
            </button>
        </div>
    );
};

export default HabitLoopScreen;
