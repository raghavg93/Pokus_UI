import React from 'react';
import { Search, Bell, Plus, ChevronRight, Camera, Users, Dumbbell, Utensils } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import './TasksScreen.css';

const TasksScreen = ({ onNavigate }) => {
    return (
        <div className="tasks-screen">
            <header className="tasks-header">
                <div className="header-left">
                    <span className="date-badge">Today, Dec 23</span>
                    <h1>My Tasks</h1>
                </div>
                <div className="header-actions">
                    <button className="icon-btn"><Search size={24} /></button>
                    <button className="icon-btn notification"><Bell size={24} /></button>
                </div>
            </header>

            <div className="tasks-content">
                {/* Summary Section */}
                <section className="summary-section">
                    <h2>You have 4 tasks remaining today</h2>
                    <p>You're on track to finish by 6:00 PM</p>
                </section>

                {/* Tasks List */}
                <section className="upcoming-section">
                    <div className="tasks-list stacked">
                        {[
                            {
                                id: 1,
                                title: 'Fullbody Workout',
                                time: '09:30 AM - 10:30 AM',
                                location: 'Gym',
                                status: 'In Progress',
                                icon: <Dumbbell size={20} />,
                                colorClass: 'dark-blue',
                                isDark: true
                            },
                            {
                                id: 2,
                                title: 'Breakfast',
                                time: '10:30 AM - 11:00 AM',
                                location: 'Kitchen',
                                status: 'Starts in 15m',
                                icon: <Utensils size={20} />,
                                colorClass: 'muted-red',
                                isDark: false
                            },
                            {
                                id: 3,
                                title: 'Client Product Shoot',
                                time: '11:00 AM - 02:00 PM',
                                location: 'Studio A',
                                status: 'Upcoming',
                                icon: <Camera size={20} />,
                                colorClass: 'orange',
                                isDark: false
                            },
                            {
                                id: 4,
                                title: 'Meeting With Team',
                                time: '01:00 PM - 02:00 PM',
                                location: 'Office',
                                status: 'Upcoming',
                                icon: <Users size={20} />,
                                colorClass: 'light-orange',
                                isDark: false,
                                hasFooter: true
                            }
                        ].map(task => (
                            <div key={task.id} className={`task-card-stacked ${task.colorClass}`}>
                                <div className="stacked-header">
                                    <div className={`task-icon-wrapper ${task.isDark ? 'dark-mode' : ''}`}>
                                        {task.icon}
                                    </div>
                                    <div className={`status-badge ${task.isDark ? 'dark-mode' : ''}`}>
                                        {task.status === 'In Progress' && <span className="status-dot"></span>}
                                        {task.status}
                                    </div>
                                    <button className={`stacked-arrow ${task.isDark ? 'dark-mode' : ''}`}>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                                <div className="stacked-content">
                                    <h3>{task.title}</h3>
                                    <p>{task.location} • {task.time}</p>
                                </div>
                                {task.hasFooter && (
                                    <div className="stacked-footer">
                                        <div className="tags">
                                            <span className="tag personal">● Personal</span>
                                            <span className="tag work">● Work</span>
                                        </div>
                                        <div className="attendees">
                                            <div className="attendee-avatar"></div>
                                            <div className="attendee-avatar"></div>
                                            <div className="attendee-more">+5</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="fab-container">
                <button className="fab-add">
                    <Plus size={24} />
                </button>
            </div>

            <BottomNav activeTab="tasks" onNavigate={onNavigate} />
        </div>
    );
};

export default TasksScreen;
