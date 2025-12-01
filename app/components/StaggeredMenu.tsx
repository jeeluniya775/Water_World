'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StaggeredMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Types', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Header with toggle button */}
      <header className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          STAY
        </div>

        {/* Menu Toggle Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex flex-col justify-center items-center w-10 h-10 gap-1.5 cursor-pointer group"
          aria-label="Toggle menu"
        >
          {/* Top line */}
          <motion.span
            initial={false}
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-0.5 bg-gray-900 dark:bg-white rounded-full group-hover:bg-blue-600 dark:group-hover:bg-blue-400 transition-colors"
          />

          {/* Middle line */}
          <motion.span
            initial={false}
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-0.5 bg-gray-900 dark:bg-white rounded-full group-hover:bg-blue-600 dark:group-hover:bg-blue-400 transition-colors"
          />

          {/* Bottom line */}
          <motion.span
            initial={false}
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-0.5 bg-gray-900 dark:bg-white rounded-full group-hover:bg-blue-600 dark:group-hover:bg-blue-400 transition-colors"
          />
        </motion.button>
      </header>

      {/* Animated Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800"
          >
            <motion.div
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="space-y-3 sm:space-y-4">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    variants={itemVariants}
                    onClick={() => setIsOpen(false)}
                    className="menu-item-link"
                  >
                    <span className="menu-item-text">{item.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Overlay backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 dark:bg-black/40 z-40 top-20"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default StaggeredMenu;
