import React, { useState, useEffect } from 'react';
import { X, Search, Phone, Calendar, Clock, MessageCircle, User, MapPin, ChevronRight, Star } from 'lucide-react';
import './AssistantActionOverlay.css';

const AssistantActionOverlay = ({ isOpen, onClose, mode }) => {
    const [step, setStep] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            setStep(1);
            setSearchQuery('');
            setSelectedItem(null);
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible) return null;

    const getTitle = () => {
        switch (mode) {
            case 'call': return 'Who would you like to call?';
            case 'reserve': return 'Where would you like to reserve?';
            case 'book': return 'What would you like to book?';
            case 'message': return 'Who would you like to message?';
            default: return 'Assistant';
        }
    };

    const getPlaceholder = () => {
        switch (mode) {
            case 'call': return 'Search contacts...';
            case 'reserve': return 'Search restaurants...';
            case 'book': return 'Search services...';
            case 'message': return 'Search contacts...';
            default: return 'Search...';
        }
    };

    // Mock data based on mode
    const getItems = () => {
        if (mode === 'call' || mode === 'message') {
            return [
                { id: 1, title: 'Dr. Smith', subtitle: 'Mobile • +1 555-0123', icon: <User size={20} /> },
                { id: 2, title: 'Mom', subtitle: 'Home • +1 555-0124', icon: <User size={20} /> },
                { id: 3, title: 'John Doe', subtitle: 'Work • +1 555-0125', icon: <User size={20} /> },
                { id: 4, title: 'Sarah Wilson', subtitle: 'Mobile • +1 555-0126', icon: <User size={20} /> },
            ];
        } else if (mode === 'reserve') {
            return [
                { id: 1, title: 'La Piazza', subtitle: 'Italian • 4.8 ★ • 0.5mi', icon: <MapPin size={20} /> },
                { id: 2, title: 'Sushi Master', subtitle: 'Japanese • 4.6 ★ • 1.2mi', icon: <MapPin size={20} /> },
                { id: 3, title: 'The Burger Joint', subtitle: 'American • 4.5 ★ • 0.8mi', icon: <MapPin size={20} /> },
            ];
        } else {
            return [
                { id: 1, title: 'Haircut', subtitle: 'Salon Luxe • 1h', icon: <Star size={20} /> },
                { id: 2, title: 'Dentist Checkup', subtitle: 'City Dental • 45m', icon: <Star size={20} /> },
                { id: 3, title: 'Car Service', subtitle: 'AutoFix • 2h', icon: <Star size={20} /> },
            ];
        }
    };

    const handleItemClick = (item) => {
        setSelectedItem(item);
        setStep(2);
    };

    const renderStep1 = () => (
        <div className="overlay-step fade-in">
            <div className="search-container">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder={getPlaceholder()}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                />
            </div>
            <div className="items-list">
                {getItems().map((item) => (
                    <div key={item.id} className="list-item" onClick={() => handleItemClick(item)}>
                        <div className="item-icon">
                            {item.icon}
                        </div>
                        <div className="item-info">
                            <h3>{item.title}</h3>
                            <p>{item.subtitle}</p>
                        </div>
                        <ChevronRight size={16} className="item-arrow" />
                    </div>
                ))}
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="overlay-step fade-in">
            <div className="selected-context">
                <div className="context-icon-large">
                    {selectedItem?.icon}
                </div>
                <h2>{selectedItem?.title}</h2>
                <p>{selectedItem?.subtitle}</p>
            </div>

            <div className="action-options">
                {mode === 'call' && (
                    <button className="primary-action-btn" onClick={onClose}>
                        <Phone size={20} />
                        <span>Call Now</span>
                    </button>
                )}

                {(mode === 'reserve' || mode === 'book') && (
                    <div className="datetime-picker">
                        <h3>Select Time</h3>
                        <div className="time-slots">
                            <button className="time-slot active">6:00 PM</button>
                            <button className="time-slot">6:30 PM</button>
                            <button className="time-slot">7:00 PM</button>
                        </div>
                        <button className="primary-action-btn" onClick={onClose}>
                            <Calendar size={20} />
                            <span>Confirm {mode === 'reserve' ? 'Reservation' : 'Booking'}</span>
                        </button>
                    </div>
                )}

                {mode === 'message' && (
                    <div className="quick-message">
                        <textarea placeholder="Type your message..." rows="3"></textarea>
                        <button className="primary-action-btn" onClick={onClose}>
                            <MessageCircle size={20} />
                            <span>Send Message</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className={`assistant-overlay ${isOpen ? 'open' : ''}`}>
            <div className="overlay-backdrop" onClick={onClose} />
            <div className="overlay-content">
                <div className="overlay-header">
                    <h2>{step === 1 ? getTitle() : 'Confirm Action'}</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>
                <div className="overlay-body">
                    {step === 1 ? renderStep1() : renderStep2()}
                </div>
            </div>
        </div>
    );
};

export default AssistantActionOverlay;
