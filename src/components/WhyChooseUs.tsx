import { motion, type Variants } from 'framer-motion';
import { Sparkles, TrendingUp, Monitor } from 'lucide-react';

interface SolutionCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badgeBg: string; // Tailored badge background for the corner tab
}

const solutions: SolutionCard[] = [
  {
    id: 'automation',
    title: 'Automation Tools',
    description:
      'Intelligent, rules-based systems that remove repetitive work, reduce errors, and standardize processes. Automate tasks like data processes, schedules, and reports to improve efficiency and reduce costs.',
    icon: <Sparkles className="w-5 h-5 text-white" />,
    badgeBg: 'bg-[#123175]', // Dark navy blue
  },
  {
    id: 'analytics',
    title: 'Analytics Dashboards',
    description:
      'Customizable dashboards that consolidate data into clear, real-time views. With features like interactive filters, predictive analytics, they reveal trends, highlight KPIs, and support faster, smarter decision-making.',
    icon: <TrendingUp className="w-5 h-5 text-white" />,
    badgeBg: 'bg-[#5B0888]', // Deep purple
  },
  {
    id: 'ux',
    title: 'User Experience Solutions',
    description:
      'Intuitive, responsive interfaces that simplify tasks, improve engagement, and ensure accessibility for all users. Seamlessly integrated into existing systems, they boost adoption, productivity, and user satisfaction.',
    icon: <Monitor className="w-5 h-5 text-white" />,
    badgeBg: 'bg-[#123175]', // Dark navy blue
  },
];

export default function WhyChooseUs() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <section id="why-choose-us" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            Why Choose Our Solution?
          </h2>
          <p className="text-gray-500 text-base sm:text-lg">
            Instantly automate, analyze, and enhance decisions.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {solutions.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
              className="bg-white rounded-[24px] p-8 lg:p-10 relative overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] border border-gray-100 transition-shadow duration-300 min-h-[300px]"
            >
              {/* Card Content */}
              <div className="space-y-4 text-left pr-4">
                <h3 className="text-xl font-bold text-[#1B62F0]">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              {/* Bottom-Right Corner Badge */}
              <div
                className={`absolute bottom-0 right-0 ${item.badgeBg} p-3.5 rounded-tl-[20px] flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}