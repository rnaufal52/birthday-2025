import { motion } from 'framer-motion';

const Intro = ({ onOpen }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-pink-50 z-50 overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute w-64 h-64 bg-pink-300 rounded-full blur-3xl opacity-50 -top-10 -left-10"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-50 -bottom-20 -right-20"
        animate={{ scale: [1, 1.3, 1], rotate: [0, -60, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "backOut" }}
        className="relative z-10 text-center cursor-pointer"
        onClick={onOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="w-40 h-40 mx-auto mb-6 bg-white rounded-2xl shadow-xl flex items-center justify-center border-4 border-pink-200 relative"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-6xl">🎁</span>
          <motion.div 
            className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            !
          </motion.div>
        </motion.div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2 font-serif">
          For You
        </h1>
        <p className="text-gray-500">Tap to open</p>
      </motion.div>
    </div>
  );
};

export default Intro;
