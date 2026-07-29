import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Lock, Gauge, PhoneCall } from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: React.ReactNode;
  description: string;
}

const features: FeatureItem[] = [
  {
    id: 'security',
    icon: <Lock className="w-5 h-5 text-[#1B62F0]" />,
    description:
      'Your funds and data are protected with bank-grade encryption, multi-layer security protocols, ensuring a safe and secure investment experience.',
  },
  {
    id: 'tracking',
    icon: <Gauge className="w-5 h-5 text-[#1B62F0]" />,
    description:
      'Stay in control of your savings with real-time tracking of your earnings and interest growth. Access detailed insights, and track your progress—all in one dashboard.',
  },
  {
    id: 'support',
    icon: <PhoneCall className="w-5 h-5 text-[#1B62F0]" />,
    description:
      'Get 24/7 dedicated support from our expert team via live chat, email, and phone, ensuring a hassle-free experience whenever you need help.',
  },
];

export default function Features() {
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
    <section id="features" className="bg-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
              className="bg-white rounded-[24px] p-8 lg:p-10 flex flex-col items-start gap-6 relative transition-shadow duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] border border-gray-100/80"
            >
              {/* Icon Container with subtle inner highlight */}
              <div className="w-11 h-11 rounded-full bg-blue-50/80 flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                {feature.icon}
              </div>

              {/* Text Description */}
              <p className="text-gray-900 text-left font-medium text-base sm:text-[1.05rem] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}