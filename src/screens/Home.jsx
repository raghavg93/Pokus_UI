import React, { useState } from 'react';
import { Bell, Search, Home as HomeIcon, User, Mic, ShoppingBag, Calendar, Utensils, Scissors, ShoppingCart, Plus, ClipboardList, MessageCircle, Phone, Shirt, Car, ArrowUpRight, ArrowDownLeft, Info } from 'lucide-react';
import ActiveOperationCard from '../components/ActiveOperationCard';
import RoutineCard from '../components/RoutineCard';
import BottomNav from '../components/BottomNav';
import AssistantActionOverlay from '../components/AssistantActionOverlay';
import './Home.css';

const Home = ({ onNavigate, isNewUser }) => {
    const [overlayOpen, setOverlayOpen] = useState(false);
    const [overlayMode, setOverlayMode] = useState('call'); // call, reserve, book, message

    const openOverlay = (mode) => {
        setOverlayMode(mode);
        setOverlayOpen(true);
    };

    return (
        <div className="home-screen">
            <header className="home-header">
                <div className="user-greeting">
                    <h1>Good Morning, Raghav</h1>
                    <p>Pokus is active.</p>
                </div>
                <div className="header-actions">
                    <div className="avatar">R</div>
                </div>
            </header>

            <div className="scroll-content">
                {/* 1. Text Input (Top) */}
                <section className="section quick-actions" style={{ marginBottom: '24px' }}>
                    <div className="chat-trigger" onClick={() => onNavigate('chat')}>
                        <div className="trigger-input">
                            <span className="placeholder">Ask Pokus to...</span>
                        </div>
                        <button className="trigger-mic">
                            <Mic size={20} />
                        </button>
                    </div>
                </section>

                {/* 2. Outbound / Assistant Status */}
                {!isNewUser && (
                    <section className="section active-ops">
                        <div onClick={() => onNavigate('call')}>
                            <ActiveOperationCard
                                title="Calling Dr. Smith"
                                subtitle="Negotiating appointment time"
                                status="Dialing..."
                                type="call"
                            />
                        </div>
                    </section>
                )}

                {/* 3. Suggestions (Assistant Actions) */}
                <section className="section assistant-actions">
                    <div className="section-header">
                        <h2>Assistant Actions</h2>
                    </div>
                    <div className="actions-grid">
                        <button className="action-btn" onClick={() => onNavigate('chat', { initialContext: 'Call' })}>
                            <div className="action-icon"><Phone size={24} /></div>
                            <span>Call</span>
                        </button>
                        <button className="action-btn" onClick={() => onNavigate('chat', { initialContext: 'Reserve' })}>
                            <div className="action-icon"><Utensils size={24} /></div>
                            <span>Reserve</span>
                        </button>
                        <button className="action-btn" onClick={() => onNavigate('chat', { initialContext: 'Book' })}>
                            <div className="action-icon"><Scissors size={24} /></div>
                            <span>Book</span>
                        </button>
                        <button className="action-btn" onClick={() => onNavigate('chat', { initialContext: 'Message' })}>
                            <div className="action-icon"><MessageCircle size={24} /></div>
                            <span>Message</span>
                        </button>
                    </div>
                </section>

                {/* 4. Inbound Call Log (Bottom) */}
                <section className="section recent-activity">
                    <div className="section-header">
                        <h2>Recents</h2>
                    </div>
                    <div className="call-log-list">
                        <div className="call-log-item" onClick={() => onNavigate('call-detail', { callData: { name: 'Dr. Smith', type: 'Mobile', time: '2 mins ago' } })}>
                            <div className="call-icon incoming">
                                <Phone size={16} fill="currentColor" />
                            </div>
                            <div className="call-details">
                                <span className="call-name">Dr. Smith</span>
                                <span className="call-type">
                                    Mobile <span className="separator">•</span> 2 mins ago
                                </span>
                            </div>
                            <div className="call-info">
                                <Info size={20} />
                            </div>
                        </div>

                        <div className="call-log-item" onClick={() => onNavigate('call-detail', { callData: { name: 'Mom', type: 'Home', time: '10:30 AM' } })}>
                            <div className="call-icon missed">
                                <Phone size={16} fill="currentColor" />
                            </div>
                            <div className="call-details">
                                <span className="call-name missed">Mom</span>
                                <span className="call-type">
                                    Home <span className="separator">•</span> 10:30 AM
                                </span>
                            </div>
                            <div className="call-info">
                                <Info size={20} />
                            </div>
                        </div>

                        <div className="call-log-item" onClick={() => onNavigate('call-detail', { callData: { name: 'Pizza Place', type: 'Work', time: 'Yesterday' } })}>
                            <div className="call-icon outgoing">
                                <Phone size={16} fill="currentColor" />
                                <ArrowUpRight size={10} className="direction-icon" />
                            </div>
                            <div className="call-details">
                                <span className="call-name">Pizza Place</span>
                                <span className="call-type">
                                    Work <span className="separator">•</span> Yesterday
                                </span>
                            </div>
                            <div className="call-info">
                                <Info size={20} />
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            <BottomNav activeTab="home" onNavigate={onNavigate} />

            <AssistantActionOverlay
                isOpen={overlayOpen}
                onClose={() => setOverlayOpen(false)}
                mode={overlayMode}
            />
        </div>
    );
};

export default Home;
