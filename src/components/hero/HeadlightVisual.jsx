import { motion } from 'framer-motion';
import { fadeIn } from '../../constants/animations';

export const HeadlightVisual = ({ isDarkMode }) => {
  return (
    <motion.div
      className={`lg:w-1/2 w-full max-w-md h-80 ${
        isDarkMode
          ? 'bg-gray-800 border-orange-500 shadow-orange-500/20'
          : 'bg-gray-200 border-gray-400 shadow-gray-400/20'
      } rounded-xl border-2 shadow-2xl flex items-center justify-center p-4`}
      variants={fadeIn}
    >
      <svg
        width="400"
        height="200"
        viewBox="0 0 400 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <rect x="0" y="150" width="400" height="50" fill={isDarkMode ? "#1f2937" : "#4b5563"} />
        <rect x="20" y="174" width="360" height="2" fill={isDarkMode ? "#6b7280" : "#d1d5db"} />

        <rect x="50" y="120" width="40" height="20" rx="4" fill={isDarkMode ? "#374151" : "#1f2933"} />
        <circle cx="90" cy="130" r="3" fill="#FE5516" />

        <path d="M90 130 L 300 150 L 300 170 Z" fill="#E8D9BB" opacity="0.1" />

        <path
          d="M90 130 L 250 80 L 350 150 Z"
          fill="#FE5516"
          opacity="0.3"
          style={{ animation: 'beamSweep 5s infinite linear' }}
        />

        <style>{`
          @keyframes beamSweep {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(10px, -20px) rotate(-10deg); }
            50% { transform: translate(0, 0) rotate(0deg); }
            75% { transform: translate(-10px, -20px) rotate(10deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
          }
        `}</style>
      </svg>
    </motion.div>
  );
};
