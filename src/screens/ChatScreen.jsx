import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Mic, Plus, Smile, MoreHorizontal } from 'lucide-react';
import './ChatScreen.css';

const ChatScreen = ({ onNavigate, initialContext }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi, I'm doing good, thanks for asking. How about you?", sender: 'user', time: '10:00 am' },
        { id: 2, text: "Same here, everything's good. Have you made any plans for vacation yet?", sender: 'bot', time: '10:00 am' },
        { id: 3, text: "Not really. Do you have any ideas?", sender: 'user', time: '10:01 am' }
    ]);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (initialContext) {
            setInputText(`I want to ${initialContext.toLowerCase()}...`);
        }
    }, [initialContext]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (inputText.trim() === '') return;

        const newMessage = {
            id: messages.length + 1,
            text: inputText,
            sender: 'user',
            time: 'Now'
        };

        setMessages([...messages, newMessage]);
        setInputText('');

        // Simulate bot response
        setTimeout(() => {
            const botResponse = {
                id: messages.length + 2,
                text: "That sounds great! I can help you research some options.",
                sender: 'bot',
                time: 'Now'
            };
            setMessages(prev => [...prev, botResponse]);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="chat-screen">
            <header className="chat-header-curved">
                <div className="header-top-row">
                    <button className="back-btn-white" onClick={() => onNavigate('home')}>
                        <ArrowLeft size={24} />
                    </button>
                    <div className="header-title">
                        <h2>New Task</h2>
                        <div className="online-status">
                            <span className="dot"></span> Online
                        </div>
                    </div>
                    <button className="menu-btn-white">
                        <MoreHorizontal size={24} />
                    </button>
                </div>
            </header>

            <div className="messages-container">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message-wrapper ${msg.sender} fade-in-up`}>
                        <div className="message-content">
                            <div className="message-bubble">
                                {msg.text}
                            </div>
                            <span className="message-time">{msg.time}</span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area-clean">
                <button className="icon-btn">
                    <Plus size={24} />
                </button>
                <div className="input-pill">
                    <input
                        type="text"
                        placeholder="Type Message"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        autoFocus
                    />
                    <button className="icon-btn-small">
                        <Smile size={20} />
                    </button>
                </div>
                {inputText ? (
                    <button className="send-btn-purple" onClick={handleSend}>
                        <Send size={20} />
                    </button>
                ) : (
                    <button className="mic-btn-purple">
                        <Mic size={20} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default ChatScreen;
