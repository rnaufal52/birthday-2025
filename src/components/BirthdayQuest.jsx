import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const BirthdayQuest = ({ onComplete, onInteract }) => {
  const [stage, setStage] = useState('balloons'); // balloons, blackout, cake
  const [poppedCount, setPoppedCount] = useState(0);
  
  // Confetti effect when popping balloons
  const popBalloon = (e) => {
    if (onInteract) onInteract(); // Start music on first click

    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { x, y }
    });
    
    setPoppedCount(prev => prev + 1);
  };

  useEffect(() => {
    if (poppedCount >= 3) {
      setTimeout(() => {
        setStage('blackout');
      }, 500);
    }
  }, [poppedCount]);

  useEffect(() => {
    if (stage === 'blackout') {
      const timer = setTimeout(() => {
        setStage('cake');
      }, 1000); 
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleBlowCandles = () => {
    onComplete();
  };

  return (
    <div className="relative w-full h-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* PHASE 1: BALLOONS */}
      <AnimatePresence>
        {stage === 'balloons' && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Instruction */}
            <motion.div 
               initial={{opacity: 0, y: -20}}
               animate={{opacity: 1, y: 0}}
               className="absolute top-10 left-0 right-0 text-center z-10 pointer-events-auto"
            >
              <h2 className="text-2xl font-bold text-pink-600 bg-white/50 backdrop-blur px-4 py-2 rounded-full inline-block shadow-sm">
                Pop 3 Balloons! 🎈 ({poppedCount}/3)
              </h2>
            </motion.div>

            {/* Balloons */}
            {[...Array(3)].map((_, i) => (
              <Balloon key={i} delay={i * 0.5} onClick={popBalloon} />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* PHASE 2: BLACKOUT */}
      <AnimatePresence>
        {stage === 'blackout' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
          >
            {/* Totally black */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 3: CAKE */}
      <AnimatePresence>
        {stage === 'cake' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 bg-gray-900 z-40 flex flex-col items-center justify-center overflow-hidden"
          >
             <div className="relative mb-20">
                <Cake />
             </div>

             <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 3.5, type: "spring" }}
                onClick={handleBlowCandles}
                className="mt-10 px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-white rounded-full font-bold text-xl shadow-[0_0_30px_rgba(251,191,36,0.4)] active:scale-95 transition-transform border-4 border-white/20"
             >
                🌬️ Make a Wish
             </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- SUB COMPONENTS ---

const Balloon = ({ delay, onClick }) => {
  const [popped, setPopped] = useState(false);
  const colors = ['bg-rose-400', 'bg-sky-400', 'bg-emerald-400', 'bg-amber-400', 'bg-violet-400'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const randomX = Math.floor(Math.random() * 80) + 10; 

  if (popped) return null;

  return (
    <motion.div
      initial={{ y: '120vh', x: `${randomX}vw` }}
      animate={{ y: '-100vh' }}
      transition={{ 
        duration: 8 + Math.random() * 4, 
        delay: delay, 
        ease: "linear",
        repeat: Infinity 
      }}
      className="absolute pointer-events-auto cursor-pointer touch-manipulation"
      onClick={(e) => {
        setPopped(true);
        onClick(e);
      }}
    >
        <div className={`w-28 h-36 ${randomColor} rounded-[50%] opacity-90 shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.1)] relative flex items-center justify-center transform hover:scale-105 transition-transform`}>
            <div className="w-4 h-10 bg-white/30 rounded-[50%] absolute top-6 left-6 rotate-[-15deg] blur-[1px]"></div>
            <div className="w-1 h-24 bg-white/40 absolute top-full left-1/2 -translate-x-1/2 origin-top animate-wave"></div>
        </div>
    </motion.div>
  );
};

const Cake = () => {
    // Staggered build animation variants
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.5
            }
        }
    };

    const dropInVariants = {
        hidden: { y: -200, opacity: 0, scale: 0.5 },
        visible: { 
            y: 0, 
            opacity: 1, 
            scale: 1,
            transition: { type: "spring", bounce: 0.4, duration: 1 }
        }
    };

    const popUpVariants = {
        hidden: { scale: 0, y: 20 },
        visible: { 
            scale: 1, 
            y: 0,
            transition: { type: "spring", bounce: 0.6 }
        }
    };

    const flameVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: { 
            opacity: 1, 
            scale: 1,
            transition: { delay: 0.5, duration: 0.3 }
        }
    };

    return (
        <motion.div 
            className="relative flex items-center justify-center mt-20"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* 1. Plate */}
            <motion.div 
                className="absolute bottom-0 w-80 h-4 bg-white rounded-full shadow-2xl"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
            />

            {/* 2. Bottom Layer */}
            <motion.div 
                className="w-64 h-24 bg-gradient-to-r from-rose-200 to-rose-300 rounded-lg relative z-10 shadow-lg border-b-8 border-rose-300/50"
                variants={dropInVariants}
            >
                {/* Decoration */}
                <div className="absolute top-1/2 w-full h-2 bg-rose-400/20 blur-sm"></div>
            </motion.div>
            
            {/* 3. Top Layer */}
            <motion.div 
                className="absolute bottom-24 w-48 h-20 bg-gradient-to-r from-rose-100 to-rose-200 rounded-lg z-20 shadow-md border-b-4 border-rose-200/50 flex items-center justify-center"
                variants={dropInVariants}
            >
               <span className="font-serif text-rose-400 font-bold text-xl opacity-80">HBD</span>
            </motion.div>

            {/* 4. Frosting Drips */}
            <motion.div 
                className="absolute bottom-[70px] left-[35px] flex gap-2 z-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                 <div className="w-48 h-4 bg-white rounded-full absolute top-5 left-0 blur-sm"></div>
            </motion.div>

            {/* 5. Toppings (Strawberries) */}
            <motion.div className="absolute bottom-[176px] z-30 flex gap-8" variants={popUpVariants}>
                 <div className="w-8 h-10 bg-red-500 rounded-b-xl rounded-t-full shadow-inner rotate-[-15deg] border-l-2 border-red-300">
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></div>
                 </div>
                 <div className="w-8 h-10 bg-red-500 rounded-b-xl rounded-t-full shadow-inner rotate-[15deg] border-r-2 border-red-300">
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-400 rounded-full"></div>
                 </div>
            </motion.div>

            {/* 6. Candles */}
            <motion.div className="absolute bottom-[176px] z-20" variants={popUpVariants}>
                 <div className="flex gap-4">
                     <Candle delay={0} variants={flameVariants}/>
                 </div>
            </motion.div>
        </motion.div>
    );
};

const Candle = ({ variants }) => (
    <div className="relative">
        <div className="w-4 h-16 bg-gradient-to-b from-blue-200 to-blue-400 rounded-sm border-2 border-white/40 shadow-sm relative z-10">
            {/* Stripes */}
            <div className="absolute top-2 w-full h-1 bg-white/30 -rotate-12"></div>
            <div className="absolute top-6 w-full h-1 bg-white/30 -rotate-12"></div>
            <div className="absolute top-10 w-full h-1 bg-white/30 -rotate-12"></div>
        </div>
        <motion.div 
            variants={variants}
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-6 origin-bottom"
        >
             <div className="w-full h-full bg-orange-400 rounded-[50%] blur-[2px] animate-pulse">
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-3 bg-yellow-200 rounded-[50%]"></div>
             </div>
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-orange-500/30 rounded-full blur-md"></div>
        </motion.div>
    </div>
);

export default BirthdayQuest;
