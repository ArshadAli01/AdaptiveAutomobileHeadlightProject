import { motion } from 'framer-motion';
import { ThemeToggle } from './ui/ThemeToggle';
import { scrollToSection } from '../utils/scroll';

export const Header = ({ theme, isDarkMode, onToggleTheme }) => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 ${theme.header} backdrop-blur-sm p-4 border-b shadow-xl max-w-7xl mx-auto flex justify-between items-center`}
    >
      <div
        className="text-2xl font-extrabold text-orange-500 cursor-pointer"
        onClick={() => scrollToSection('hero-section')}
      >
        AdaptiveLight
      </div>
      <nav className="flex items-center">
        <div className="flex space-x-6">
          <button
            className={`${theme.navText} font-medium transition duration-300`}
            onClick={() => scrollToSection('problem-solution')}
          >
            The Challenge
          </button>
          <button
            className={`${theme.navText} font-medium transition duration-300`}
            onClick={() => scrollToSection('how-it-works')}
          >
            Technology
          </button>
          <button
            className={`${theme.navText} font-medium transition duration-300`}
            onClick={() => scrollToSection('cost')}
          >
            Pricing
          </button>
        </div>

        <div className={`h-6 w-px mx-6 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'}`}></div>

        <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
      </nav>
    </motion.header>
  );
};
