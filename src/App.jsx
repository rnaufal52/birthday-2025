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
      {/* Audio Element */}
      <audio id="bg-music" loop>
        <source src="/bgm.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {gameState === 'playing' && (
          <motion.div
            key="quest"
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 1 }}
          >
            {/* Pass function to start music on interaction */}
            <BirthdayQuest 
              onComplete={handleQuestComplete} 
              onInteract={() => {
                const audio = document.getElementById('bg-music');
                if (audio && audio.paused) {
                  audio.play().catch(e => console.log("Audio play failed:", e));
                  audio.volume = 0.5;
                }
              }}
            />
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
