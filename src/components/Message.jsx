import { motion } from 'framer-motion';

const Message = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50"
    >
      <h2 className="text-2xl font-bold text-pink-500 mb-6 font-serif">
        My Dearest,
      </h2>
      <div className="space-y-4 text-gray-700 leading-relaxed font-light text-lg">
        <p>
          On your special day, I just want to tell you how incredibly lucky I am to have you in my life. You bring so much joy, laughter, and love into my world.
        </p>
        <p>
          Every moment with you is a gift, and I can't wait to create more beautiful memories together. May this year bring you as much happiness as you give to everyone around you.
        </p>
        <p>
          I love you more than words can say.
        </p>
        <div className="pt-6 font-handwriting text-3xl text-pink-600 rotate-2 inline-block">
          With love,
          <br />
          Rifqi Naufal
        </div>
      </div>
    </motion.div>
  );
};

export default Message;
