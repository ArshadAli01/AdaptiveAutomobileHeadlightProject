import { motion } from 'framer-motion';
import { fadeInUp } from '../../constants/animations';
import { GITHUB_REPO_URL } from '../../constants/data';
import { scrollToSection } from '../../utils/scroll';

export const PriceCard = ({ label, cost, isOur, details }) => {
  const ButtonElement = isOur ? 'a' : 'button';
  const buttonProps = isOur
    ? {
        href: GITHUB_REPO_URL,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {
        onClick: () => scrollToSection('cost'),
      };
  const buttonText = isOur ? 'View More' : 'Learn More';
  const buttonClasses = isOur
    ? 'bg-orange-500 text-gray-900 hover:bg-orange-600 shadow-md hover:shadow-lg'
    : 'bg-gray-800 text-white hover:bg-gray-900';

  return (
    <motion.div
      className={`p-8 rounded-xl w-full max-w-sm relative flex flex-col transition duration-500 shadow-2xl
        ${isOur
          ? 'bg-white border-4 border-orange-500 transform scale-[1.05] text-gray-900'
          : 'bg-gray-100 border-2 border-gray-300 text-gray-800'
        }`}
      variants={fadeInUp}
      whileHover={{ scale: isOur ? 1.07 : 1.03 }}
    >
      {isOur && (
        <div className="absolute top-[-1rem] right-[-1rem] bg-orange-500 text-gray-900 font-bold px-3 py-1 rounded-full text-sm shadow-lg">
          Best Value
        </div>
      )}

      <h4 className="text-2xl font-bold mb-1">{label}</h4>

      <div className={`font-extrabold text-5xl my-4 ${isOur ? 'text-orange-600' : 'text-gray-700'}`}>
        {cost}
      </div>

      <ul className="list-none p-0 mb-8 flex-grow">
        {details.map((detail, index) => (
          <li key={index} className="flex items-center py-2 border-b border-gray-200">
            <span
              className={`mr-3 font-bold ${
                isOur
                  ? (detail.includes('install') || detail.includes('standalone') || detail.includes('Modular')
                      ? 'text-green-600'
                      : 'text-red-500')
                  : (detail.includes('install') || detail.includes('CAN')
                      ? 'text-red-500'
                      : 'text-green-600')
              }`}
            >
              {isOur
                ? (detail.includes('install') || detail.includes('standalone') || detail.includes('Modular')
                    ? '✓'
                    : '✗')
                : (detail.includes('install') || detail.includes('CAN')
                    ? '✗'
                    : '✓')}
            </span>
            <span className={isOur ? 'text-gray-700' : 'text-gray-600'}>{detail}</span>
          </li>
        ))}
      </ul>

      <ButtonElement
        className={`py-3 rounded-lg font-semibold text-lg uppercase transition duration-300 mt-auto flex items-center justify-center
          ${buttonClasses}`}
        {...buttonProps}
      >
        {buttonText}
      </ButtonElement>
    </motion.div>
  );
};
