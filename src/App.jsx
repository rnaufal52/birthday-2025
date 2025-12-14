import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BirthdayQuest from './components/BirthdayQuest';
import Celebration from './components/Celebration';

function App() {
  const [gameState, setGameState] = useState('playing'); // playing, celebration

  const handleQuestComplete = () => {
    setGameState('celebration');
  };

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 font-sans selection:bg-pink-200 overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState === 'playing' && (
          <motion.div
            key="quest"
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 1 }}
          >
            <BirthdayQuest onComplete={handleQuestComplete} />
          </motion.div>
        )}

        {gameState === 'celebration' && (
          <Celebration key="celebration" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
