import { motion } from 'framer-motion';
import { fadeInUp } from '../../constants/animations';

export const BenefitCard = ({ icon, title, description, theme }) => {
  return (
    <motion.div
      className={`${theme.cardBg} p-6 rounded-xl border-l-4 border-orange-500 shadow-xl transition duration-300 hover:shadow-orange-500/30`}
      variants={fadeInUp}
      whileHover={{ scale: 1.03 }}
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-xl font-bold text-orange-500 mb-2">{title}</h3>
      <p className={theme.secondaryText}>{description}</p>
    </motion.div>
  );
};
