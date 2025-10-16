import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../constants/animations';
import { BenefitCard } from '../ui/BenefitCard';
import { benefitCards } from '../../constants/data';

export const Benefits = ({ theme }) => {
  return (
    <motion.section
      id="benefits"
      className="py-20 px-8 max-w-7xl mx-auto"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2
        variants={fadeInUp}
        className={`text-4xl font-bold text-center mb-12 ${theme.heading}`}
      >
        Beyond Fixed Headlights: The Benefits of Adaptivity
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefitCards.map((benefit, index) => (
          <BenefitCard key={index} {...benefit} theme={theme} />
        ))}
      </div>
    </motion.section>
  );
};
