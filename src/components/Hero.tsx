import { motion, type Variants } from 'framer-motion';

export default function Hero() {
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

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  const graphicVariants: Variants = {
    hidden: { opacity: 0, scale: 0.96, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { 
        duration: 0.7, 
        ease: [0.215, 0.61, 0.355, 1], 
        delay: 0.2,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white text-gray-900 font-sans min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        
        {/* Left Text Block */}
        <motion.div 
          className="lg:col-span-6 space-y-6 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={textVariants}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-gray-900 leading-[1.15]"
          >
            Save Smart, Grow Steady <span className="inline-block text-gray-800">–</span>
          </motion.h1>

          <motion.p 
            variants={textVariants}
            className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl"
          >
            Authentic Finance helps you organize your money with automated saving tools.
            Plan, track, and achieve your financial goals effortlessly.
          </motion.p>
        </motion.div>

        {/* Right Graphic / Image */}
        <motion.div 
          className="lg:col-span-6 flex justify-center lg:justify-end relative"
          variants={graphicVariants}
          initial="hidden"
          animate="visible"
        >
          <img 
            src="/monitor.jpg" 
            alt="Authentic Finance Dashboard Illustration" 
            className="w-full max-w-lg h-auto object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
}