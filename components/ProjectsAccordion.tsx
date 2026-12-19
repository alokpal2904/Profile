'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { SkillIcon } from './SkillIcon';

export function ProjectsAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="accordion-list">
      {PROJECTS.map((project) => {
        const isOpen = openId === project.id;
        return (
          <article
            key={project.id}
            className={`accordion-item${isOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setOpenId(project.id)}
            onMouseLeave={() => setOpenId((prev) => (prev === project.id ? null : prev))}
          >
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenId((prev) => (prev === project.id ? null : project.id))}
            >
              <span className="accordion-title">{project.title}</span>
              <span className="accordion-index mono">{project.index}</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="accordion-panel-inner">
                    <div className="project-subrow">
                      <span className="project-meta">{project.subtitle}</span>
                      <div className="project-actions">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="circle-icon-btn"
                          title="View repository on GitHub"
                          aria-label={`View ${project.title} repository on GitHub`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={15} />
                        </a>
                      </div>
                    </div>

                    <ul className="project-bullets">
                      {project.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="tech-pills">
                      {project.tech.map((t) => (
                        <span key={t} className="tech-pill">
                          <SkillIcon iconKey={t} size={13} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
