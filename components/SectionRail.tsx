'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SECTIONS } from '@/data/portfolio';

interface SectionRailProps {
  activeSection: string;
}

export function SectionRail({ activeSection }: SectionRailProps) {
  return (
    <motion.aside
      className="section-rail"
      aria-label="Section indicator"
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="rail-title">SECTIONS</div>
      <ul className="rail-list">
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className={`rail-item${isActive ? ' active' : ''}`}
              >
                <span className="rail-dot" />
                <span className="rail-label">{sec.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.aside>
  );
}
