export const getThemeClasses = (isDarkMode) => ({
  root: isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900',
  header: isDarkMode ? 'bg-gray-900/95 border-gray-700' : 'bg-white/95 border-gray-300',
  navText: isDarkMode ? 'text-gray-300 hover:text-orange-500' : 'text-gray-600 hover:text-orange-600',
  heading: isDarkMode ? 'text-amber-200' : 'text-gray-800',
  primaryText: isDarkMode ? 'text-white' : 'text-gray-900',
  secondaryText: isDarkMode ? 'text-gray-400' : 'text-gray-600',
  sectionBg: isDarkMode ? 'bg-gray-950' : 'bg-gray-200',
  cardBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
  cardBorder: isDarkMode ? 'border-gray-700' : 'border-gray-300',
  priceSectionBg: isDarkMode ? 'bg-amber-200 text-gray-900' : 'bg-blue-100 text-gray-900',
  footerBg: isDarkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-300 border-gray-400',
  footerText: isDarkMode ? 'text-gray-500' : 'text-gray-700',
});
