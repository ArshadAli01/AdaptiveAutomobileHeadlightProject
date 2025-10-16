import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../constants/animations';
import { scrollToSection } from '../../utils/scroll';
import { GITHUB_REPO_URL } from '../../constants/data';
import { HeadlightVisual } from './HeadlightVisual';

export const HeroSection = ({ theme, isDarkMode }) => {
  return (
    <motion.section
      id="hero-section"
      className="flex flex-col lg:flex-row items-center justify-between min-h-[85vh] p-8 lg:p-16 max-w-7xl mx-auto gap-10"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.6 }}
    >
      <div className="lg:w-1/2 text-center lg:text-left">
        <motion.h1
          variants={fadeInUp}
          className={`text-5xl lg:text-6xl font-extrabold ${theme.heading} mb-6 leading-tight`}
        >
          Adaptive Automobile Headlights: Optimal Visibility, Enhanced Safety
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className={`text-xl ${theme.secondaryText} mb-10 max-w-xl lg:mx-0 mx-auto`}
        >
          Our <strong>Arduino-based</strong> system retrofits any vehicle, transforming standard fixed
          illumination into dynamic, intelligent lighting that anticipates curves and minimizes glare
          for oncoming drivers.
        </motion.p>
        <motion.div className="flex justify-center lg:justify-start space-x-4" variants={fadeInUp}>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-orange-500 text-gray-900 font-bold rounded-lg shadow-lg hover:bg-orange-600 transition duration-300 flex items-center justify-center"
          >
            View More (GitHub)
          </a>
          <button
            className="px-8 py-3 border border-amber-200 text-amber-200 font-semibold rounded-lg hover:bg-amber-200/10 transition duration-300"
            onClick={() => scrollToSection('problem-solution')}
          >
            Explore Technology
          </button>
        </motion.div>
      </div>

      <HeadlightVisual isDarkMode={isDarkMode} />
    </motion.section>
  );
};
