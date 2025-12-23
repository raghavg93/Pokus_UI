import { useState } from 'react'
import Onboarding from './screens/Onboarding';
import AhaMoment from './screens/AhaMoment';
import SignUpScreen from './screens/SignUpScreen';
import SetupFirstLoopScreen from './screens/SetupFirstLoopScreen';
import InboundSetupScreen from './screens/InboundSetupScreen';
import Home from './screens/Home';
import CallDetailScreen from './screens/CallDetailScreen';
import ChatScreen from './screens/ChatScreen';
import HabitLoopScreen from './screens/HabitLoopScreen';
import CreateLoopScreen from './screens/CreateLoopScreen';
import CallScreen from './screens/CallScreen';
import SuccessScreen from './screens/SuccessScreen';
import TasksScreen from './screens/TasksScreen';

import ContactsScreen from './screens/ContactsScreen';

import ErrorBoundary from './components/ErrorBoundary';

function App() {
    const [currentScreen, setCurrentScreen] = useState('onboarding');
    const [navParams, setNavParams] = useState({});

    const navigateTo = (screen, params = {}) => {
        setCurrentScreen(screen);
        setNavParams(params);
    };

    return (
        <ErrorBoundary>
            <div className="app-container">
                {currentScreen === 'onboarding' && (
                    <Onboarding onComplete={() => navigateTo('signup')} />
                )}
                {currentScreen === 'aha' && (
                    <AhaMoment onNavigate={navigateTo} testComplete={navParams.testComplete} callType={navParams.callType} />
                )}
                {currentScreen === 'signup' && (
                    <SignUpScreen onComplete={() => navigateTo('aha')} />
                )}
                {currentScreen === 'inbound-setup' && (
                    <InboundSetupScreen onNavigate={navigateTo} />
                )}
                {currentScreen === 'setup-first' && (
                    <SetupFirstLoopScreen onNavigate={navigateTo} />
                )}
                {currentScreen === 'home' && (
                    <Home onNavigate={navigateTo} isNewUser={true} />
                )}
                {currentScreen === 'chat' && (
                    <ChatScreen onNavigate={navigateTo} initialContext={navParams.initialContext} />
                )}
                {currentScreen === 'habit-loop' && (
                    <HabitLoopScreen onNavigate={navigateTo} />
                )}
                {currentScreen === 'create-loop' && (
                    <CreateLoopScreen onNavigate={navigateTo} template={navParams.template} />
                )}
                {currentScreen === 'call' && (
                    <CallScreen onNavigate={navigateTo} returnTo={navParams.returnTo} callType={navParams.callType} />
                )}
                {currentScreen === 'call-detail' && (
                    <CallDetailScreen onNavigate={navigateTo} callData={navParams.callData} />
                )}
                {currentScreen === 'success' && (
                    <SuccessScreen onNavigate={navigateTo} />
                )}
                {currentScreen === 'tasks' && (
                    <TasksScreen onNavigate={navigateTo} />
                )}
                {currentScreen === 'contacts' && (
                    <ContactsScreen onNavigate={navigateTo} />
                )}
            </div>
        </ErrorBoundary>
    )
}

export default App
