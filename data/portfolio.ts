export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  bullets: string[];
  tech: string[];
  repoUrl: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  color: string;
}

export interface SkillCategory {
  label: string;
  items: SkillItem[];
}

export const PROFILE = {
  name: 'Alok Pal',
  role: 'Backend & Full-Stack Engineer',
  status: 'Available for full-time and internships',
  location: 'Mumbai, Maharashtra',
  email: 'alok.pal2904@gmail.com',
  quote: '“IF SKY IS THE LIMIT, THEN GO THERE”',
  socials: [
    {
      label: 'Resume',
      href: 'https://drive.google.com/file/d/1_HxILBeOmVDo1Pes4JagQH_oP_mGRaB1/view?usp=sharing',
      icon: 'resume'
    },
    {
      label: 'GitHub',
      href: 'https://github.com/alokpal2904',
      icon: 'github'
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/alok-pal-9895a133b/',
      icon: 'linkedin'
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/OMzyQhoxip/',
      icon: 'leetcode'
    },
    {
      label: 'GeeksforGeeks',
      href: 'https://www.geeksforgeeks.org/profile/alokpaoowg',
      icon: 'gfg'
    }
  ]
};

export const ABOUT_PARAGRAPHS = [
  'I’m Alok Pal, a final-year Computer Engineering student at Vivekanand Education Society’s Institute of Technology (VESIT), with a CGPA of 8.18.',
  'I build backend and full-stack applications with Java, Spring Boot, PostgreSQL, React, Next.js, Node.js, and FastAPI. My work also explores AI systems, retrieval-augmented generation, and agent workflows using tools like LangChain, CrewAI, and vector databases.',
  'Across LeetCode and GeeksforGeeks, I’ve solved more than 180 problems. I’m interested in thoughtful engineering across secure systems, data, and AI.'
];

export const ACHIEVEMENTS = [
  {
    title: '180+ problems solved',
    subtitle: 'Across LeetCode and GeeksforGeeks',
    badge: 'LeetCode · GFG'
  },
  {
    title: 'LeetCode 50 Days Badge',
    subtitle: 'Earned in 2026',
    badge: '# 01'
  },
  {
    title: 'Smart India Hackathon 2025',
    subtitle: 'Cleared the college-level internal round with ForensiAI',
    badge: '# 02'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'upi-offline-mesh',
    index: '# 01',
    title: 'UPI Offline Mesh',
    subtitle: 'Offline payments · Java 17 · Spring Boot 3',
    bullets: [
      'A backend and software mesh simulator for routing UPI payments phone-to-phone until a bridge node reaches the internet.',
      'Protected packets with hybrid RSA-OAEP and AES-256-GCM encryption, plus a signed 24-hour freshness window.',
      'Built idempotent, atomic settlement to reject replayed or duplicate payments; concurrency tests verify exactly-once behavior.'
    ],
    tech: ['Java 17', 'Spring Boot 3', 'Spring Data JPA', 'H2', 'JUnit'],
    repoUrl: 'https://github.com/alokpal2904/UPI-Offline-Mesh'
  },
  {
    id: 'forensiai',
    index: '# 02',
    title: 'ForensiAI',
    subtitle: 'Multilingual forensic RAG · SIH 2025',
    bullets: [
      'A forensic investigation assistant that searches UFDR evidence in English, Hindi, and Hinglish, returning grounded answers with citations.',
      'Includes case timelines, geospatial views, and case export workflows for investigators.',
      'A 50-query multilingual benchmark reached 82% Hit@5 and 0.79 MRR.'
    ],
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'ChromaDB', 'RAG'],
    repoUrl: 'https://github.com/alokpal2904/UFDR-An-Intelligence-Agent'
  },
  {
    id: 'autoresolve-ai',
    index: '# 03',
    title: 'AutoResolve AI',
    subtitle: 'Autonomous incident-to-fix VS Code extension',
    bullets: [
      'An agentic VS Code workflow that investigates production incidents, finds root causes, applies fixes, validates them, and opens pull requests.',
      'Coordinates local and cloud coding agents through incident analysis, code changes, and test validation.',
      'Designed to keep the investigation and resolution workflow inside the editor.'
    ],
    tech: ['TypeScript', 'VS Code', 'AI agents', 'GitHub'],
    repoUrl: 'https://github.com/alokpal2904/AutoResolve-AI---Autonomous-Incident-to-Fix-Agent'
  },
  {
    id: 'enterprise-it-support-copilot',
    index: '# 04',
    title: 'Enterprise IT Support Copilot',
    subtitle: 'Agentic RAG · Forward deployed engineering',
    bullets: [
      'An IT support assistant that checks trusted internal documentation first and uses public web sources only when internal evidence is insufficient.',
      'Turns an agentic RAG workflow into a deployable support product with grounded answers.',
      'Combines retrieval, evidence checks, query refinement, and web research in one workflow.'
    ],
    tech: ['LangGraph', 'FastAPI', 'Pinecone', 'Groq', 'Tavily'],
    repoUrl: 'https://github.com/alokpal2904/Enterprise-IT-Support'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: 'Languages',
    items: [
      { name: 'C++', iconKey: 'cpp', color: '#00599C' },
      { name: 'Java', iconKey: 'java', color: '#ED8B00' },
      { name: 'Python', iconKey: 'python', color: '#3776AB' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#F7DF1E' },
      { name: 'SQL', iconKey: 'sql', color: '#38BDF8' },
      { name: 'HTML', iconKey: 'html', color: '#E34F26' }
    ]
  },
  {
    label: 'Frameworks & Libraries',
    items: [
      { name: 'STL', iconKey: 'stl', color: '#60A5FA' },
      { name: 'FastAPI', iconKey: 'fastapi', color: '#009688' },
      { name: 'React', iconKey: 'react', color: '#61DAFB' },
      { name: 'Node.js', iconKey: 'nodejs', color: '#5FA04E' },
      { name: 'Streamlit', iconKey: 'streamlit', color: '#FF4B4B' },
      { name: 'LangChain', iconKey: 'langchain', color: '#34D399' },
      { name: 'CrewAI', iconKey: 'crewai', color: '#F97316' }
    ]
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#4169E1' },
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248' },
      { name: 'ChromaDB', iconKey: 'chromadb', color: '#F59E0B' },
      { name: 'FAISS', iconKey: 'faiss', color: '#818CF8' }
    ]
  },
  {
    label: 'AI & AI Tools',
    items: [
      { name: 'RAG', iconKey: 'rag', color: '#C084FC' },
      { name: 'AI Agents', iconKey: 'agents', color: '#A78BFA' },
      { name: 'MCP', iconKey: 'mcp', color: '#E879F9' },
      { name: 'PyTorch', iconKey: 'pytorch', color: '#EE4C2C' },
      { name: 'Hugging Face', iconKey: 'huggingface', color: '#FFD21E' }
    ]
  },
  {
    label: 'Core CS Fundamentals',
    items: [
      { name: 'Data Structures', iconKey: 'dsa', color: '#F472B6' },
      { name: 'System Design', iconKey: 'systemdesign', color: '#60A5FA' },
      { name: 'OOP', iconKey: 'oop', color: '#FB7185' },
      { name: 'Computer Networking', iconKey: 'networking', color: '#38BDF8' },
      { name: 'Operating Systems', iconKey: 'os', color: '#94A3B8' },
      { name: 'DBMS', iconKey: 'dbms', color: '#FBBF24' },
      { name: 'Algorithms', iconKey: 'algorithms', color: '#34D399' },
      { name: 'Embedded Systems', iconKey: 'embedded', color: '#FB923C' },
      { name: 'Microcontrollers', iconKey: 'microcontroller', color: '#22D3EE' }
    ]
  },
  {
    label: 'Tools',
    items: [
      { name: 'Git', iconKey: 'git', color: '#F05032' },
      { name: 'GitHub', iconKey: 'github', color: '#F4F4F6' },
      { name: 'n8n', iconKey: 'n8n', color: '#EA4B71' }
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: 'OCI AI Associate',
    issuer: 'Oracle',
    date: 'October 31, 2025',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=9ACE632BC8FD478D0DE865CEFF58FEE9CAB6FE4B802E334958E599DF38E13C84'
  },
  {
    title: 'AI Agent Hackathon',
    issuer: 'Hackathon Certification',
    date: 'August 21, 2025',
    url: ''
  }
];

export const EDUCATION = {
  school: "Vivekanand Education Society's Institute of Technology",
  degree: 'Bachelor of Engineering in Computer Engineering · CGPA: 8.18',
  location: 'Mumbai, Maharashtra',
  period: 'June 2023 – June 2027'
};

export const SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' }
];
