export const GITHUB_REPO_URL = "https://github.com/ArshadAli01/AdaptiveAutomobileHeadlightProject.git";

export const howItWorksSteps = [
  {
    icon: "⚡",
    title: "Step 1: Sensor Array Activation",
    description: "Infrared and visual sensors dynamically scan the road environment for curves, obstacles, and oncoming traffic."
  },
  {
    icon: "💡",
    title: "Step 2: Microcontroller Processing",
    description: "The Arduino-based core unit computes optimal light patterns and intensity in real-time (sub-50ms latency)."
  },
  {
    icon: "📐",
    title: "Step 3: Adaptive Actuation",
    description: "Stepper motors adjust the light beam angle and focus (up to 30°) for precise, localized illumination."
  },
];

export const benefitCards = [
  {
    icon: "🛡️",
    title: "Enhanced Safety",
    description: "Up to 35% faster reaction time to hazards due to better visibility around corners."
  },
  {
    icon: "🔋",
    title: "Energy Efficiency",
    description: "Optimized power draw, focusing light only where it's needed, reducing strain on the electrical system."
  },
  {
    icon: "♻️",
    title: "Sustainable & Durable",
    description: "Modular design simplifies maintenance and uses long-life, low-heat LED components."
  },
];

export const priceData = [
  {
    label: "Luxury Adaptive Headlights",
    cost: "$1,000+",
    isOur: false,
    details: [
      "Manufacturer install only",
      "Complex CAN-BUS integration",
      "High replacement cost"
    ]
  },
  {
    label: "Our AdaptiveLight System",
    cost: "$499",
    isOur: true,
    details: [
      "Simple retrofit install",
      "Arduino standalone operation",
      "Modular, low-cost components"
    ]
  },
];
