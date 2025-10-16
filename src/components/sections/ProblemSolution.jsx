import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../constants/animations';

export const ProblemSolution = ({ theme }) => {
  return (
    <motion.section
      id="problem-solution"
      className="py-20 px-8 max-w-7xl mx-auto"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.h2
        variants={fadeInUp}
        className={`text-4xl font-bold text-center mb-16 ${theme.heading}`}
      >
        The Challenge of Night Driving & Our Innovative Solution
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          className={`${theme.cardBg} p-8 rounded-xl border-t-4 ${theme.cardBorder} shadow-xl`}
          variants={fadeInUp}
        >
          <div className="text-4xl mb-4">⚠️</div>
          <h3 className="text-2xl font-bold text-orange-500 mb-3">The Problem: Fixed Vision</h3>
          <p className={theme.secondaryText}>
            Standard headlights illuminate only the space directly ahead. This creates dangerous blind
            spots on curved roads and when navigating intersections, significantly increasing accident
            risk.
          </p>
        </motion.div>
        <motion.div
          className={`${theme.cardBg} p-8 rounded-xl border-t-4 border-orange-500 shadow-xl`}
          variants={fadeInUp}
        >
          <div className="text-4xl mb-4">✨</div>
          <h3 className={`text-2xl font-bold ${theme.heading} mb-3`}>The Solution: Adaptive Beam</h3>
          <p className={theme.secondaryText}>
            Our system uses real-time road geometry and vehicle speed data to pre-steer the light beam,
            eliminating blind spots and providing optimal, wide-area visibility before you even turn the
            wheel.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};
