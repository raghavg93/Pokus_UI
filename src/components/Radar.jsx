import React from 'react';
import './Radar.css';

const Radar = () => {
    return (
        <div className="radar-container">
            <div className="radar-circle circle-1"></div>
            <div className="radar-circle circle-2"></div>
            <div className="radar-circle circle-3"></div>
            <div className="radar-sweep"></div>
            <div className="radar-center-dot"></div>
        </div>
    );
};

export default Radar;
