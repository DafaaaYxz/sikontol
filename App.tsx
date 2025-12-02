
import React, { useState } from 'react';
import { AppState } from './types';
import IntroVideo from './components/IntroVideo';
import ProtocolSelector from './components/ProtocolSelector';
import ProtocolRunner from './components/ProtocolRunner';
import GameCollection from './components/GameCollection';
import MikuChat from './components/MikuChat';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.INTRO);

  const handleIntroComplete = () => {
    setCurrentState(AppState.HOME);
  };

  const handleProtocolSelect = (state: AppState) => {
    setCurrentState(state);
  };

  const handleBackToHome = () => {
    setCurrentState(AppState.HOME);
  };

  return (
    <div className="w-full min-h-screen bg-wb-black text-white selection:bg-wb-pink selection:text-white">
      {currentState === AppState.INTRO && (
        <IntroVideo onComplete={handleIntroComplete} />
      )}

      {currentState === AppState.HOME && (
        <ProtocolSelector onSelect={handleProtocolSelect} />
      )}

      {(currentState === AppState.PROTOCOL_OBLITERATION || currentState === AppState.PROTOCOL_GACOR) && (
        <ProtocolRunner 
          mode={currentState} 
          onBack={handleBackToHome} 
        />
      )}

      {currentState === AppState.GAME_COLLECTION && (
        <GameCollection onBack={handleBackToHome} />
      )}

      {currentState === AppState.CHAT_MIKU && (
        <MikuChat onBack={handleBackToHome} />
      )}
    </div>
  );
};

export default App;