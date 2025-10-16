import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../constants/animations';
import { PriceCard } from '../ui/PriceCard';
import { priceData } from '../../constants/data';

export const Pricing = ({ theme }) => {
  return (
    <motion.section
      id="cost"
      className={`py-20 px-8 ${theme.priceSectionBg} max-w-7xl mx-auto`}
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2 variants={fadeInUp} className="text-4xl font-bold text-center mb-4 text-gray-900">
        High-End Technology at an Accessible Price
      </motion.h2>
      <motion.p variants={fadeInUp} className="text-center text-gray-700 mb-16 text-lg">
        Up to <strong>85% cost reduction</strong> compared to manufacturer-installed systems.
      </motion.p>

      <div className="flex flex-col md:flex-row justify-center items-stretch gap-10">
        {priceData.map((data, index) => (
          <PriceCard key={index} {...data} />
        ))}
      </div>
    </motion.section>
  );
};
