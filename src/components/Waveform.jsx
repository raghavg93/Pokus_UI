import React from 'react';
import './Waveform.css';

const Waveform = ({ active }) => {
    return (
        <div className={`waveform-container ${active ? 'active' : ''}`}>
            <div className="bar bar-1"></div>
            <div className="bar bar-2"></div>
            <div className="bar bar-3"></div>
            <div className="bar bar-4"></div>
            <div className="bar bar-5"></div>
            <div className="bar bar-6"></div>
            <div className="bar bar-7"></div>
        </div>
    );
};

export default Waveform;
