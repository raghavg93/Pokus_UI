import React from 'react';
import { Home, Users, CheckSquare } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ activeTab, onNavigate }) => {
    return (
        <div className="bottom-nav">
            <div
                className={`nav-item ${activeTab === 'contacts' ? 'active' : ''}`}
                onClick={() => onNavigate && onNavigate('contacts')}
            >
                <Users size={24} />
                <span>Contacts</span>
            </div>
            <div
                className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => onNavigate && onNavigate('home')}
            >
                <Home size={24} />
                <span>Home</span>
            </div>
            <div
                className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
                onClick={() => onNavigate && onNavigate('tasks')}
            >
                <CheckSquare size={24} />
                <span>Tasks</span>
            </div>
        </div>
    );
};

export default BottomNav;
