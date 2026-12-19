'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GREETINGS = [
  'Hello',
  'Bonjour',
  'Ciao',
  'Olà',
  'Hallo',
  'नमस्ते',
  'こんにちは',
  'Welcome'
];

interface PreloaderProps {
  playKey: number;
  onComplete: () => void;
}

export function Preloader({ playKey, onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setIndex(0);
    setVisible(true);

    let current = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      current += 1;
      if (current < GREETINGS.length) {
        setIndex(current);
        timer = setTimeout(step, current === GREETINGS.length - 1 ? 340 : 180);
      } else {
        setVisible(false);
        setTimeout(onComplete, 260);
      }
    };

    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, [playKey, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`preloader-${playKey}`}
          className="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-105%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
          }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <span className="preloader-dot" />
            <span className="preloader-word">{GREETINGS[index]}</span>
          </motion.div>

          <svg
            className="preloader-curve"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              initial={{ d: 'M0,0 L1440,0 L1440,120 Q720,165 0,120 Z' }}
              exit={{
                d: 'M0,0 L1440,0 L1440,0 Q720,0 0,0 Z',
                transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
              }}
              fill="#141517"
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
