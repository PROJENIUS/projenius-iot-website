/**
 * Central configurable placeholder pricing & comparison data for ProJenius.
 * Note: Sample/illustrative placeholder pricing for UI design; substitute live pricing when ready.
 */

export const SAMPLE_PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "₹999",
    period: "Sample Plan",
    description: "Start your journey into electronics and IoT.",
    features: [
      "Beginner-level learning",
      "Basic electronics concepts",
      "Introduction to IoT",
      "Starter project activities",
      "Basic learning resources",
    ],
    cta: "Explore Starter",
    variant: "minimal",
    popular: false,
  },
  {
    id: "explorer",
    name: "Explorer",
    price: "₹2,499",
    period: "Sample Plan",
    description: "Explore practical electronics and build your first IoT projects.",
    features: [
      "All Starter features",
      "Sensor integration",
      "Microcontroller programming",
      "Hands-on project activities",
      "Guided learning resources",
    ],
    cta: "Choose Explorer",
    variant: "layered",
    popular: false,
  },
  {
    id: "innovator",
    name: "Innovator",
    price: "₹4,999",
    period: "Sample Plan",
    description: "Take your technical skills further with advanced practical learning.",
    features: [
      "All Explorer features",
      "Advanced IoT projects",
      "Robotics fundamentals",
      "Automation activities",
      "Advanced project guidance",
    ],
    cta: "Choose Innovator",
    variant: "featured-3d",
    popular: true,
    badge: "Most Popular (Sample)",
  },
  {
    id: "institutional",
    name: "Institutional",
    price: "Custom Quote",
    period: "Campuses & Labs",
    description: "Flexible learning solutions for schools, colleges and institutions.",
    features: [
      "Bulk kit requirements",
      "Customised learning programs",
      "Institutional workshops",
      "Faculty training",
      "Dedicated support",
    ],
    cta: "Request a Quote",
    variant: "institutional",
    popular: false,
  },
];

export const FEATURE_COMPARISON_ROWS = [
  { feature: "Learning resources", starter: true, explorer: true, innovator: true, institutional: true },
  { feature: "Electronics components", starter: "Starter Pack", explorer: true, innovator: true, institutional: "Bulk Custom" },
  { feature: "Sensor integration", starter: false, explorer: true, innovator: true, institutional: true },
  { feature: "Microcontroller programming", starter: false, explorer: true, innovator: true, institutional: true },
  { feature: "IoT projects", starter: "Intro", explorer: true, innovator: "Advanced", institutional: "Custom" },
  { feature: "Robotics activities", starter: false, explorer: false, innovator: true, institutional: true },
  { feature: "Project guidance", starter: "Basic", explorer: "Guided", innovator: "Advanced", institutional: "Dedicated" },
  { feature: "Workshop access", starter: false, explorer: "Optional", innovator: true, institutional: true },
  { feature: "Faculty support", starter: false, explorer: false, innovator: false, institutional: true },
  { feature: "Institutional customisation", starter: false, explorer: false, innovator: false, institutional: true },
];
