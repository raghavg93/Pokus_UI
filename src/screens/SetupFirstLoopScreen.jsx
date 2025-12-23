import React from 'react';
import { ShoppingBag, Utensils, Shirt, ArrowRight } from 'lucide-react';
import './SetupFirstLoopScreen.css';

const SetupFirstLoopScreen = ({ onNavigate }) => {
    const templates = [
        {
            id: 'laundry',
            icon: <Shirt size={32} />,
            title: 'Laundry',
            desc: 'Automate pickup & delivery',
            color: 'orange',
            trigger: 'weekly_schedule',
            action: 'book_cleaner'
        },
        {
            id: 'cook',
            icon: <Utensils size={32} />,
            title: 'Cook',
            desc: 'Schedule daily/weekly meals',
            color: 'green',
            trigger: 'weekly_schedule',
            action: 'reserve_table'
        },
        {
            id: 'groceries',
            icon: <ShoppingBag size={32} />,
            title: 'Groceries',
            desc: 'Auto-restock pantry',
            color: 'blue',
            trigger: 'low_inventory',
            action: 'order_groceries'
        }
    ];

    const handleSelect = (template) => {
        onNavigate('create-loop', { template });
    };

    return (
        <div className="setup-first-screen">
            <div className="setup-header">
                <h1>Now, let's put it on autopilot.</h1>
                <p>Pick a habit loop to set up.</p>
            </div>

            <div className="templates-grid">
                {templates.map(template => (
                    <div
                        key={template.id}
                        className={`template-card ${template.color}`}
                        onClick={() => handleSelect(template)}
                    >
                        <div className="template-icon">
                            {template.icon}
                        </div>
                        <div className="template-info">
                            <h3>{template.title}</h3>
                            <p>{template.desc}</p>
                        </div>
                        <div className="template-arrow">
                            <ArrowRight size={20} />
                        </div>
                    </div>
                ))}
            </div>

            <button className="skip-link" onClick={() => onNavigate('home')}>
                I'll set this up later
            </button>
        </div>
    );
};

export default SetupFirstLoopScreen;
