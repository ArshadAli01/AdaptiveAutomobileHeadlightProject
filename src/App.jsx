import { useTheme } from './hooks/useTheme';
import { getThemeClasses } from './utils/theme';
import { Header } from './components/Header';
import { HeroSection } from './components/hero/HeroSection';
import { ProblemSolution } from './components/sections/ProblemSolution';
import { HowItWorks } from './components/sections/HowItWorks';
import { Benefits } from './components/sections/Benefits';
import { Pricing } from './components/sections/Pricing';
import { Footer } from './components/Footer';

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const theme = getThemeClasses(isDarkMode);

  return (
    <div className={`min-h-screen font-sans ${theme.root}`}>
      <Header theme={theme} isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
      <HeroSection theme={theme} isDarkMode={isDarkMode} />
      <ProblemSolution theme={theme} />
      <HowItWorks theme={theme} isDarkMode={isDarkMode} />
      <Benefits theme={theme} />
      <Pricing theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default App;
