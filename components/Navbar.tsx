'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' }
];

export function Navbar({ activeSection, onReplayIntro }: NavbarProps) {
  return (
    <motion.header
      className="navbar-wrap"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="navbar" aria-label="Primary navigation">
        <a
          href="#intro"
          className="nav-brand"
          title="Click to scroll to top · Double-click to replay intro"
          onDoubleClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            onReplayIntro();
          }}
        >
          Alok Pal
        </a>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
