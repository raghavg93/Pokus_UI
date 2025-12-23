import React, { useState, useEffect } from 'react';
import { Phone, Users, ArrowRight, Check, Star, Mic, MoreVertical, Signal, ArrowLeft, Calendar, FileText } from 'lucide-react';
import './AhaMoment.css';
import './CallScreen.css'; // Import CallScreen styles

const AhaMoment = ({ onNavigate, testComplete, callType }) => {
    const [status, setStatus] = useState(testComplete ? 'summary' : 'initial');
    const [showPermission, setShowPermission] = useState(false);
    const [showContacts, setShowContacts] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Call Overlay State
    const [showCallOverlay, setShowCallOverlay] = useState(false);
    const [selectedContact, setSelectedContact] = useState(null);
    const [callStatus, setCallStatus] = useState('Dialing...');

    const contacts = [
        { id: 1, name: 'Mom', number: '+1 (555) 010-1234', initial: 'M', color: '#f472b6' },
        { id: 2, name: 'Bestie', number: '+1 (555) 012-3456', initial: 'B', color: '#60a5fa' },
        { id: 3, name: 'Partner', number: '+1 (555) 019-8765', initial: 'P', color: '#a78bfa' },
        { id: 4, name: 'Boss', number: '+1 (555) 011-2233', initial: 'B', color: '#fbbf24' }
    ];

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        if (showCallOverlay) {
            const timer = setTimeout(() => {
                setCallStatus('Connected');
            }, 2000);
            return () => clearTimeout(timer);
        } else {
            setCallStatus('Dialing...');
        }
    }, [showCallOverlay]);

    const handleTestCall = (type) => {
        if (type === 'friend') {
            setShowPermission(true);
        } else {
            // Brief Me - direct call
            setSelectedContact({
                id: 0,
                name: 'Pokus Brief',
                initial: 'P',
                color: '#7c3aed'
            });
            setShowCallOverlay(true);
        }
    };

    const handlePermissionAllow = () => {
        setShowPermission(false);
        setShowContacts(true);
    };

    const handleContactSelect = (contact) => {
        setSelectedContact(contact);
        setShowContacts(false);
        setShowCallOverlay(true);
    };

    const handleEndCall = () => {
        setShowCallOverlay(false);
        setStatus('summary');
    };

    return (
        <div className="aha-screen">
            {status === 'initial' && (
                <div className="aha-content">
                    <div className="aha-header">
                        <h1>Test Drive Pokus</h1>
                        <p>See how I handle real-world tasks.</p>
                    </div>
                    {/* ... existing initial options ... */}
                    <div className="aha-options">
                        <div className="aha-card primary" onClick={() => handleTestCall('brief')}>
                            <div className="aha-icon-wrapper">
                                <Phone size={24} color="white" />
                            </div>
                            <div className="aha-text">
                                <h3>Brief Me</h3>
                                <p>I'll call you with a 30s summary.</p>
                            </div>
                            <div className="aha-action">
                                <ArrowRight size={20} color="#8b5cf6" />
                            </div>
                        </div>

                        <div className="aha-card secondary" onClick={() => handleTestCall('friend')}>
                            <div className="aha-icon-wrapper secondary">
                                <Users size={24} color="#7c3aed" />
                            </div>
                            <div className="aha-text">
                                <h3>Call a Friend</h3>
                                <p>I will call and introduce your new assistant.</p>
                            </div>
                            <div className="aha-action">
                                <ArrowRight size={20} color="#94a3b8" />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Summary Overlay */}
            {status === 'summary' && (
                <div className="aha-modal-overlay">
                    <div className="summary-modal fade-in-up">
                        <div className="summary-icon">
                            <Check size={32} />
                        </div>
                        <h3>Call Completed</h3>
                        <p className="summary-subtitle">Here's what happened on the call with {selectedContact?.name}:</p>

                        <div className="summary-content-box">
                            <p>
                                "Hey! I just spoke with {selectedContact?.name}. I introduced myself as your new AI assistant. They were impressed and said they're looking forward to seeing how I can help organize things!"
                            </p>
                        </div>

                        <button className="primary-btn" onClick={() => onNavigate('inbound-setup')}>
                            Done
                        </button>
                    </div>
                </div>
            )}

            {showPermission && (
                <div className="aha-modal-overlay">
                    <div className="permission-modal fade-in-up">
                        <div className="permission-icon">
                            <Users size={32} />
                        </div>
                        <h3>"Pokus" Would Like to Access Your Contacts</h3>
                        <p>This allows you to select friends for the AI to call.</p>
                        <div className="permission-actions">
                            <button className="perm-btn deny" onClick={() => setShowPermission(false)}>Don't Allow</button>
                            <button className="perm-btn allow" onClick={handlePermissionAllow}>Allow</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Contact List Modal */}
            {showContacts && (
                <div className="aha-modal-overlay">
                    <div className="contacts-modal fade-in-up">
                        <div className="contacts-header">
                            <h3>Select a Contact</h3>
                            <button className="close-btn" onClick={() => setShowContacts(false)}>×</button>
                        </div>
                        <div className="contacts-search">
                            <input
                                type="text"
                                placeholder="Search contacts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <div className="contacts-list">
                            {filteredContacts.map(contact => (
                                <div key={contact.id} className="contact-item" onClick={() => handleContactSelect(contact)}>
                                    <div className="contact-avatar" style={{ background: contact.color }}>
                                        {contact.initial}
                                    </div>
                                    <div className="contact-info">
                                        <span className="contact-name">{contact.name}</span>
                                        <span className="contact-number">{contact.number}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Live Call Bar Overlay */}
            {showCallOverlay && selectedContact && (
                <div className="live-call-bar fade-in-up">
                    <div className="live-bar-content">
                        <div className="live-bar-info">
                            <div className="live-bar-avatar" style={{ background: selectedContact.color || '#7c3aed' }}>
                                {selectedContact.initial}
                            </div>
                            <div className="live-bar-text">
                                <span className="live-contact-name">{selectedContact.name}</span>
                                <span className="live-call-status">{callStatus}</span>
                            </div>
                        </div>
                        <div className="live-bar-controls">
                            <button className="live-control-btn end-call" onClick={handleEndCall}>
                                <Phone size={20} style={{ transform: 'rotate(135deg)' }} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AhaMoment;
