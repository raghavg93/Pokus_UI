import React from 'react';
import './RoutineCard.css';

const RoutineCard = ({ icon, title, status, time, color }) => {
    return (
        <div className={`routine-card ${color}`}>
            <div className="routine-icon">
                {icon}
            </div>
            <div className="routine-info">
                <h3>{title}</h3>
                <p className="routine-status">{status}</p>
                <p className="routine-time">{time}</p>
            </div>
        </div>
    );
};

export default RoutineCard;
