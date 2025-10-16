## Please click on the following link to see how the project is operated.:
https://youtu.be/x-dIwwO30LU

# AdaptiveLight Project

A modern, responsive landing page for an adaptive automobile headlight system built with React, Vite, Tailwind CSS, and Framer Motion.

## Project Structure

```
src/
├── components/
│   ├── hero/
│   │   ├── HeadlightVisual.jsx    # Animated headlight visualization
│   │   └── HeroSection.jsx        # Hero section with CTA
│   ├── sections/
│   │   ├── Benefits.jsx           # Benefits section
│   │   ├── HowItWorks.jsx         # How it works section
│   │   ├── Pricing.jsx            # Pricing comparison
│   │   ├── ProblemSolution.jsx    # Problem/solution section
│   │   └── index.js               # Section exports
│   ├── ui/
│   │   ├── BenefitCard.jsx        # Benefit card component
│   │   ├── PriceCard.jsx          # Price comparison card
│   │   ├── StepCard.jsx           # How-it-works step card
│   │   ├── ThemeToggle.jsx        # Dark/light mode toggle
│   │   └── index.js               # UI component exports
│   ├── Footer.jsx                 # Footer component
│   └── Header.jsx                 # Navigation header
├── constants/
│   ├── animations.js              # Framer Motion variants
│   └── data.js                    # Content data
├── hooks/
│   └── useTheme.js                # Theme management hook
├── utils/
│   ├── scroll.js                  # Smooth scroll utility
│   └── theme.js                   # Theme class generator
├── App.jsx                        # Main app component
└── main.jsx                       # Entry point
```

## Features

- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Dark/light mode toggle
- Modular component architecture
- Clean separation of concerns

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion 12
- JavaScript (no TypeScript)

## Getting Started

Install dependencies:
```bash
npm install
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

