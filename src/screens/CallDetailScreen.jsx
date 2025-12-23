import React, { useState } from 'react';
import { ArrowLeft, Phone, Calendar, Clock, CheckSquare, Send } from 'lucide-react';
import './CallDetailScreen.css';

const CallDetailScreen = ({ onNavigate, callData }) => {
    const [taskInput, setTaskInput] = useState('');
    const [showCallModal, setShowCallModal] = useState(false);
    const [callMessage, setCallMessage] = useState('');

    const handleCreateTask = () => {
        if (taskInput.trim()) {
            // In a real app, this would save the task
            console.log('Creating task:', taskInput);
            onNavigate('success'); // Or back to home with a success toast
        }
    };

    const handleStartCall = () => {
        setShowCallModal(false);
        onNavigate('call', {
            callType: 'mobile',
            returnTo: 'call-detail',
            context: callMessage
        });
    };

    return (
        <div className="call-detail-screen">
            <header className="detail-header">
                <button className="back-btn" onClick={() => onNavigate('home')}>
                    <ArrowLeft size={24} />
                </button>
                <h1>Call Details</h1>
                <div className="placeholder"></div>
            </header>

            <div className="caller-profile">
                <div className="profile-avatar">
                    {callData?.name ? callData.name[0] : 'U'}
                </div>
                <h2>{callData?.name || 'Unknown Caller'}</h2>
                <p className="call-meta">
                    {callData?.type || 'Mobile'} • {callData?.time || 'Just now'}
                </p>
                <div className="profile-actions">
                    <button className="profile-action-btn" onClick={() => setShowCallModal(true)}>
                        <Phone size={20} />
                        <span>Call</span>
                    </button>
                    <button className="profile-action-btn">
                        <Calendar size={20} />
                        <span>Schedule</span>
                    </button>
                </div>
            </div>

            <div className="detail-content">
                <section className="summary-section">
                    <h3><Clock size={16} /> Call Summaries</h3>
                    <div className="summary-list">
                        <div className="summary-card">
                            <div className="summary-date">Today, 10:30 AM</div>
                            <p>
                                Discussion about the upcoming appointment. Confirmed availability for Tuesday at 10:00 AM.
                                Mentioned needing to bring previous medical records.
                            </p>
                        </div>
                        <div className="summary-card">
                            <div className="summary-date">Yesterday, 4:15 PM</div>
                            <p>
                                Missed call. Left a voicemail asking to reschedule the initial consultation.
                            </p>
                        </div>
                        <div className="summary-card">
                            <div className="summary-date">Dec 18, 2:00 PM</div>
                            <p>
                                Initial inquiry about services and pricing. Sent pricing PDF via email.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <section className="task-section fixed-bottom">
                <h3><CheckSquare size={16} /> Give a Task</h3>
                <div className="task-input-container">
                    <textarea
                        placeholder="e.g., Remind me to bring medical records..."
                        value={taskInput}
                        onChange={(e) => setTaskInput(e.target.value)}
                    />
                    <button
                        className={`send-task-btn ${taskInput.trim() ? 'active' : ''}`}
                        onClick={handleCreateTask}
                        disabled={!taskInput.trim()}
                    >
                        <Send size={20} />
                        <span>Create Task</span>
                    </button>
                </div>
            </section>

            {/* Call Context Modal */}
            {showCallModal && (
                <div className="modal-overlay">
                    <div className="call-modal fade-in-up">
                        <h3>Call Context</h3>
                        <p>What should I say or ask during this call?</p>
                        <textarea
                            placeholder="e.g., Ask if they accept my insurance..."
                            value={callMessage}
                            onChange={(e) => setCallMessage(e.target.value)}
                            autoFocus
                        />
                        <div className="modal-actions">
                            <button className="modal-btn cancel" onClick={() => setShowCallModal(false)}>Cancel</button>
                            <button className="modal-btn start" onClick={handleStartCall}>Start Call</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CallDetailScreen;
