import React, { useState } from 'react';
import { Search, Plus, Phone, MessageCircle, MoreVertical } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import './ContactsScreen.css';

const ContactsScreen = ({ onNavigate }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const contacts = [
        { id: 1, name: 'Mom', number: '+1 (555) 010-1234', initial: 'M', color: '#f472b6', relation: 'Family' },
        { id: 2, name: 'Dad', number: '+1 (555) 010-5678', initial: 'D', color: '#60a5fa', relation: 'Family' },
        { id: 3, name: 'Bestie', number: '+1 (555) 012-3456', initial: 'B', color: '#a78bfa', relation: 'Friend' },
        { id: 4, name: 'Boss', number: '+1 (555) 011-2233', initial: 'B', color: '#fbbf24', relation: 'Work' },
        { id: 5, name: 'Dr. Smith', number: '+1 (555) 019-8765', initial: 'D', color: '#34d399', relation: 'Health' },
        { id: 6, name: 'Alice', number: '+1 (555) 123-4567', initial: 'A', color: '#f87171', relation: 'Friend' },
        { id: 7, name: 'Bob', number: '+1 (555) 987-6543', initial: 'B', color: '#818cf8', relation: 'Work' },
        { id: 8, name: 'Charlie', number: '+1 (555) 456-7890', initial: 'C', color: '#fb923c', relation: 'Friend' },
    ];

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="contacts-screen">
            <header className="contacts-header-main">
                <h1>Contacts</h1>
                <button className="add-contact-btn">
                    <Plus size={24} />
                </button>
            </header>

            <div className="contacts-search-container">
                <div className="search-bar">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="contacts-list-content">
                {filteredContacts.map(contact => (
                    <div key={contact.id} className="contact-card">
                        <div className="contact-avatar-wrapper" style={{ background: contact.color }}>
                            {contact.initial}
                        </div>
                        <div className="contact-details">
                            <span className="contact-name-main">{contact.name}</span>
                            <span className="contact-relation">{contact.relation}</span>
                        </div>
                        <div className="contact-actions">
                            <button className="action-icon-btn">
                                <Phone size={20} />
                            </button>
                            <button className="action-icon-btn">
                                <MessageCircle size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <BottomNav activeTab="contacts" onNavigate={onNavigate} />
        </div>
    );
};

export default ContactsScreen;
