'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StaggeredMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', number: '01' },
    { label: 'About', number: '02' },
    { label: 'Projects', number: '03' },
    { label: 'Contact', number: '04' },
  ];

  const colors = ['#B19EEF', '#5227FF', '#2D1B69'];

  const prelayerVariants = {
    hidden: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    visible: (direction: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'power4.out',
      },
    }),
    exit: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      transition: {
        duration: 0.32,
        ease: 'power3.in',
      },
    }),
  };

  const panelVariants = {
    hidden: {
      x: 100,
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: 'power4.out',
        delay: 0.15,
      },
    },
    exit: {
      x: 100,
      opacity: 0,
      transition: {
        duration: 0.32,
        ease: 'power3.in',
      },
    },
  };

  const containerVariants = {
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: 140,
      opacity: 0,
      rotate: 10,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: 'power4.out',
      },
    },
    exit: {
      y: 140,
      opacity: 0,
      rotate: 10,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  const numberVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full h-screen">
      {/* Header with toggle button */}
      <header className="staggered-menu-header">
        <div className="staggered-menu-logo">
          React Bits
        </div>

        {/* Menu Toggle Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="staggered-menu-toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <motion.span
            initial={false}
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="staggered-menu-line"
          />
          <motion.span
            initial={false}
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="staggered-menu-line"
          />
          <motion.span
            initial={false}
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="staggered-menu-line"
          />
          <span className="staggered-menu-label">
            {isOpen ? 'Close' : 'Menu'}
          </span>
        </motion.button>
      </header>

      {/* Colored Prelayers */}
      <AnimatePresence>
        {isOpen && (
          <>
            {colors.map((color, idx) => (
              <motion.div
                key={`prelayer-${idx}`}
                custom={1}
                variants={prelayerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="staggered-menu-prelayer"
                style={{
                  background: color,
                  right: 0,
                  zIndex: 9 - idx,
                  width: `clamp(260px, 38vw, 420px)`,
                  animationDelay: `${idx * 0.07}s`,
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="staggered-menu-panel-wrapper"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Overlay backdrop */}
            <motion.div
              className="staggered-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.nav
              variants={panelVariants}
              className="staggered-menu-panel"
            >
              <motion.div
                className="staggered-menu-panel-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <ul className="staggered-menu-list">
                  {menuItems.map((item, idx) => (
                    <motion.li
                      key={item.label}
                      variants={itemVariants}
                      className="staggered-menu-item-wrapper"
                    >
                      <a href="#" className="staggered-menu-item">
                        <span className="staggered-menu-item-label">
                          {item.label}
                        </span>
                        <motion.span
                          variants={numberVariants}
                          className="staggered-menu-item-number"
                        >
                          {item.number}
                        </motion.span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StaggeredMenu;
