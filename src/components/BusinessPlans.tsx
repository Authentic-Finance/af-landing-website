import { motion, type Variants } from 'framer-motion';
import { User, Building2, CheckCircle2 } from 'lucide-react';

export default function BusinessPlans() {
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

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <section id="business-plans" className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Illustration Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <div className="bg-white rounded-[28px] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-100/80 w-full max-w-md flex justify-center items-center">
              <img
                src="/business_img.jpg"
                alt="Business Plans Team Illustration"
                className="w-full h-auto object-contain max-h-[380px]"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="lg:col-span-7 space-y-8 text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {/* Title & Description */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#1B62F0] tracking-tight">
                Business Plans
              </h2>
              <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-xl">
                Our approach serves both individuals and organizations with tailored solutions for different needs.
              </p>
            </motion.div>

            {/* Section 1: For Individuals */}
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-blue-50 text-[#1B62F0]">
                <div className="p-1 rounded-md bg-white shadow-xs">
                  <User className="w-4 h-4 text-[#1B62F0]" />
                </div>
                <span className="font-bold text-sm tracking-wide">For Individuals</span>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3 pl-1">
                <li className="flex items-center gap-3 text-gray-600 text-base sm:text-[1.05rem] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#1B62F0] shrink-0" />
                  <span>Affordable subscription plans for premium tools.</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600 text-base sm:text-[1.05rem] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#1B62F0] shrink-0" />
                  <span>One-time purchases for specialized applications.</span>
                </li>
              </ul>
            </motion.div>

            {/* Section 2: For Businesses */}
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-purple-50 text-[#6B21A8]">
                <div className="p-1 rounded-md bg-white shadow-xs">
                  <Building2 className="w-4 h-4 text-[#6B21A8]" />
                </div>
                <span className="font-bold text-sm tracking-wide">For Businesses</span>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3 pl-1">
                <li className="flex items-center gap-3 text-gray-600 text-base sm:text-[1.05rem] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6B21A8] shrink-0" />
                  <span>Automation systems and advanced analytics dashboards.</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600 text-base sm:text-[1.05rem] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6B21A8] shrink-0" />
                  <span>Subscription licensing, white-label integrations, and consultancy.</span>
                </li>
              </ul>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}