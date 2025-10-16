import { motion } from 'framer-motion';
import { fadeInUp } from '../../constants/animations';

export const StepCard = ({ icon, title, description, isDarkMode }) => {
  return (
    <motion.div
      className={`${
        isDarkMode
          ? 'bg-gray-900 border-gray-700 hover:shadow-orange-500/30'
          : 'bg-white border-gray-200 hover:shadow-orange-500/20'
      } p-6 rounded-xl border shadow-2xl transition duration-300`}
      variants={fadeInUp}
      whileHover={{ scale: 1.03 }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className={`text-xl font-bold ${isDarkMode ? 'text-amber-200' : 'text-gray-800'} mb-2`}>
        {title}
      </h3>
      <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{description}</p>
    </motion.div>
  );
};
