import { motion, useScroll } from 'motion/react';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#111111] dark:bg-white z-50 origin-left transition-colors pointer-events-none"
    />
  );
};
