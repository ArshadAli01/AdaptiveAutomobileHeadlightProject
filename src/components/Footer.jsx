import { motion } from 'framer-motion';

export const Footer = ({ theme }) => {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, amount: 0.5 }}
      className={`p-8 ${theme.footerBg} text-center border-t`}
    >
      <p className={`${theme.footerText} text-sm`}>
        © 2025 AdaptiveLight Project. Optimized for Safety and Efficiency. | Contact Information |
        Privacy Policy
      </p>
    </motion.footer>
  );
};
