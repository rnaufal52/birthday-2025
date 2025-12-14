import { motion } from 'framer-motion';
import photo1 from '../assets/photo-1.jpg';
import photo2 from '../assets/photo-2.jpg';
import photo3 from '../assets/photo-3.jpg';
import photo4 from '../assets/photo-4.jpg';

const photos = [
  { id: 1, src: photo1, rotate: 2, caption: "Smile 😊" },
  { id: 2, src: photo2, rotate: -3, caption: "Sweet Days 🎂" },
  { id: 3, src: photo3, rotate: 1, caption: "You're the best 😘" },
  { id: 4, src: photo4, rotate: -2, caption: "Us 💛" },
];

const Gallery = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="grid grid-cols-2 gap-4 auto-rows-fr"
    >
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          className="relative aspect-[3/4] bg-white p-2 pb-8 rounded-sm shadow-md rotate-2 hover:rotate-0 hover:z-10 transition-all duration-300 transform"
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: photo.rotate }}
          transition={{ delay: 1 + index * 0.2, type: "spring", stiffness: 100 }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
        >
          <div className="w-full h-full overflow-hidden bg-gray-100 mb-2">
            <img 
              src={photo.src} 
              alt="Memory" 
              className="w-full h-full object-cover filter sepia-[0.3] contrast-[0.9]" 
            />
          </div>
          <div className="absolute bottom-2 left-0 right-0 text-center font-handwriting text-gray-600 text-sm transform -rotate-1">
             {photo.caption}
          </div>
        </motion.div>
      ))}
      
      {/* Decorative floating elements */}
      <motion.div
        className="absolute -top-10 -right-10 text-6xl pointer-events-none"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        🎈
      </motion.div>
    </motion.div>
  );
};

export default Gallery;
