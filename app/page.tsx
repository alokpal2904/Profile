'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Mail,
  Github,
  Linkedin,
  BookOpen,
  Terminal,
  ExternalLink,
  FileText
} from 'lucide-react';
import {
  PROFILE,
  ACHIEVEMENTS,
  SKILL_CATEGORIES,
  CERTIFICATIONS,
  EDUCATION
} from '@/data/portfolio';
import { Preloader } from '@/components/Preloader';
import { StarfieldBg } from '@/components/StarfieldBg';
import { Navbar } from '@/components/Navbar';
import { SectionRail } from '@/components/SectionRail';
import { ProjectsAccordion } from '@/components/ProjectsAccordion';
import { SkillIcon } from '@/components/SkillIcon';

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'resume':
      return <FileText size={14} />;
    case 'github':
      return <Github size={14} />;
    case 'linkedin':
      return <Linkedin size={14} />;
    case 'leetcode':
      return <Terminal size={14} />;
    case 'gfg':
      return <BookOpen size={14} />;
    default:
      return <Terminal size={14} />;
  }
}

const cardMotion = {
  hidden: { opacity: 0, y: 24, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
  }
};

export default function HomePage() {
  const [playKey, setPlayKey] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [istTime, setIstTime] = useState('--:--:-- IST');

  const handlePreloaderDone = useCallback(() => {
    setReady(true);
    document.body.classList.remove('is-loading');
  }, []);

  const handleReplayIntro = useCallback(() => {
    setReady(false);
    document.body.classList.add('is-loading');
    setPlayKey((k) => k + 1);
  }, []);

  useEffect(() => {
    document.body.classList.add('is-loading');
    return () => document.body.classList.remove('is-loading');
  }, []);

  // Live IST clock (12-hour format)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Active section scroll spy
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader playKey={playKey} onComplete={handlePreloaderDone} />
      <StarfieldBg />

      <Navbar activeSection={activeSection} onReplayIntro={handleReplayIntro} />
      <SectionRail activeSection={activeSection} />

      <main className="container">
        {/* INTRO CARD */}
        <motion.section
          id="intro"
          className="card intro-card"
          initial="hidden"
          animate={ready ? 'visible' : 'hidden'}
          variants={cardMotion}
        >
          <div className="intro-header">
            <div>
              <h1 className="intro-name">{PROFILE.name}</h1>
              <p className="intro-role">{PROFILE.role}</p>
            </div>
            <div className="status-badge">
              <span className="status-dot" />
              <span>{PROFILE.status}</span>
            </div>
          </div>

          <div className="card-divider" />

          {/* ONLY 3 ITEMS: Location, Live IST Clock, Email */}
          <div className="intro-meta-grid">
            <div className="meta-item">
              <span className="meta-icon">
                <MapPin size={14} />
              </span>
              <span className="meta-text">{PROFILE.location}</span>
            </div>

            <div className="meta-item">
              <span className="meta-icon">
                <Clock size={14} />
              </span>
              <span className="meta-text mono">{istTime}</span>
            </div>

            <a href={`mailto:${PROFILE.email}`} className="meta-item meta-link">
              <span className="meta-icon">
                <Mail size={14} />
              </span>
              <span className="meta-text">{PROFILE.email}</span>
            </a>
          </div>

          <div className="social-row">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <SocialIcon name={soc.icon} />
                <span>{soc.label}</span>
              </a>
            ))}
          </div>
        </motion.section>

        {/* ABOUT CARD */}
        <motion.section
          id="about"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">About</h2>
          </div>
          <div className="card-body">
            <div className="about-body">
              <p>
                I’m Alok Pal, a final-year Computer Engineering student at Vivekanand Education Society’s Institute of Technology (VESIT), with a CGPA of <strong>8.18</strong>.
              </p>
              <p>
                I build backend and full-stack applications with Java, Spring Boot, PostgreSQL, React, Next.js, Node.js, and FastAPI. My work also explores AI systems, retrieval-augmented generation, and agent workflows using tools like LangChain, CrewAI, and vector databases.
              </p>
              <p>
                Across LeetCode and GeeksforGeeks, I’ve solved more than <strong>180 problems</strong>. I’m interested in thoughtful engineering across secure systems, data, and AI.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ACHIEVEMENTS CARD */}
        <motion.section
          id="achievements"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">
              Achievements <sup className="section-count">({ACHIEVEMENTS.length})</sup>
            </h2>
          </div>
          <div className="card-body">
            <div className="list-rows">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="list-row">
                  <div>
                    <h3 className="row-title">{ach.title}</h3>
                    <p className="row-sub">{ach.subtitle}</p>
                  </div>
                  <span className="pill-badge mono">{ach.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* PROJECTS CARD (Hover to auto slide down / leave to auto slide up) */}
        <motion.section
          id="projects"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">
              Projects <sup className="section-count">(4)</sup>
            </h2>
          </div>
          <div className="card-body">
            <ProjectsAccordion />
          </div>
        </motion.section>

        {/* SKILLS CARD */}
        <motion.section
          id="skills"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">Skills</h2>
          </div>
          <div className="card-body">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.label} className="skill-group">
                <h3 className="skill-group-label">{category.label}</h3>
                <div className="skills-grid">
                  {category.items.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="skill-tile"
                      whileHover={{ y: -2, scale: 1.015 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    >
                      <span className="skill-icon-wrap">
                        <SkillIcon iconKey={skill.iconKey} color={skill.color} size={16} />
                      </span>
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CERTIFICATIONS CARD */}
        <motion.section
          id="certifications"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">
              Certifications <sup className="section-count">({CERTIFICATIONS.length})</sup>
            </h2>
          </div>
          <div className="card-body">
            <div className="list-rows">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="list-row">
                  <div>
                    <h3 className="row-title">
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-link"
                        >
                          <span>{cert.title}</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        cert.title
                      )}
                    </h3>
                    <p className="row-sub">{cert.issuer}</p>
                  </div>
                  <span className="pill-badge mono">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* EDUCATION CARD */}
        <motion.section
          id="education"
          className="card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardMotion}
        >
          <div className="card-header">
            <h2 className="section-heading">Education</h2>
          </div>
          <div className="card-body">
            <div className="edu-row">
              <div>
                <h3 className="edu-school">{EDUCATION.school}</h3>
                <p className="edu-degree">{EDUCATION.degree}</p>
                <p className="edu-location">{EDUCATION.location}</p>
              </div>
              <div className="edu-right mono">{EDUCATION.period}</div>
            </div>
          </div>
        </motion.section>

        {/* FOOTER */}
        <motion.footer
          className="site-footer"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardMotion}
        >
          <div className="footer-left">
            <span className="footer-name">{PROFILE.name}</span>
            <span className="footer-meta">Mumbai, Maharashtra · alok.pal2904@gmail.com</span>
          </div>
          <div className="footer-links">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {soc.label}
              </a>
            ))}
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Alok Pal</span>
            <a href="#intro" className="footer-top-link">
              Back to top ↑
            </a>
          </div>
        </motion.footer>
      </main>
    </>
  );
}
