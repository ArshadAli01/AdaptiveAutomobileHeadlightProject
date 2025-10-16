import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../constants/animations';
import { StepCard } from '../ui/StepCard';
import { howItWorksSteps } from '../../constants/data';

export const HowItWorks = ({ theme, isDarkMode }) => {
  return (
    <motion.section
      id="how-it-works"
      className={`py-20 px-8 ${theme.sectionBg} max-w-7xl mx-auto`}
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2
        variants={fadeInUp}
        className={`text-4xl font-bold text-center mb-4 ${theme.heading}`}
      >
        How We Achieve Optimal Illumination
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        className={`text-center ${theme.heading} mb-12 text-lg`}
      >
        A simple, three-step process powered by a low-cost microcontroller.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {howItWorksSteps.map((step, index) => (
          <StepCard key={index} {...step} isDarkMode={isDarkMode} />
        ))}
      </div>
    </motion.section>
  );
};
