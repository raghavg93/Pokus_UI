import React, { useState, useEffect } from 'react';
import { Mic, Phone, MoreVertical, Signal } from 'lucide-react';
import './CallScreen.css';

const CallScreen = ({ onNavigate, returnTo, callType }) => {
    const [status, setStatus] = useState('Dialing...');

    useEffect(() => {
        const timer = setTimeout(() => {
            setStatus('Connected');
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleEndCall = () => {
        if (returnTo === 'aha') {
            onNavigate('aha', { testComplete: true, callType: callType });
        } else {
            onNavigate('home');
        }
    };

    return (
        <div className="call-screen">
            <div className="call-info-top-left">
                <div className="status-row">
                    <Signal size={14} />
                    <span>5G</span>
                </div>
                <div className="time-row">12:45</div>
                <div className="initials-row">JD</div>
                <h1>{callType === 'friend' ? 'John Doe' : "Dr. Smith"}</h1>
                <p className="status-text">{status}</p>
            </div>

            <div className="call-center-content">
                <p className="transcription-text">
                    {callType === 'friend'
                        ? "\"Hey John, this is Pokus. Raghav wanted me to say hi...\""
                        : "\"Hello, this is Pokus calling on behalf of Raghav...\""}
                </p>
            </div>

            <div className="call-controls-bottom">
                <button className="control-circle white">
                    <Mic size={24} color="black" />
                </button>
                <button className="control-square white" onClick={handleEndCall}>
                    <Phone size={24} color="black" style={{ transform: 'rotate(135deg)' }} />
                </button>
                <button className="control-circle white">
                    <MoreVertical size={24} color="black" />
                </button>
            </div>
        </div>
    );
};

export default CallScreen;
