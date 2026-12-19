'use client';

import React from 'react';
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiFastapi,
  SiReact,
  SiNodedotjs,
  SiStreamlit,
  SiLangchain,
  SiPostgresql,
  SiMongodb,
  SiPytorch,
  SiHuggingface,
  SiGit,
  SiGithub,
  SiN8N,
  SiSpringboot,
  SiNextdotjs,
  SiTypescript,
  SiJunit5,
  SiGraphql
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import {
  Database,
  Layers,
  Bot,
  Network,
  Cpu,
  HardDrive,
  Boxes,
  Workflow,
  BrainCircuit,
  Binary,
  Microchip,
  Server,
  Code2,
  Sparkles,
  Search,
  Zap,
  Globe,
  TerminalSquare
} from 'lucide-react';

interface SkillIconProps {
  iconKey: string;
  color?: string;
  size?: number;
}

const DEFAULT_COLORS: Record<string, string> = {
  'java 17': '#ED8B00',
  'spring boot 3': '#6DB33F',
  'spring data jpa': '#6DB33F',
  h2: '#38BDF8',
  junit: '#25A162',
  'next.js': '#FFFFFF',
  typescript: '#3178C6',
  fastapi: '#009688',
  python: '#3776AB',
  chromadb: '#F59E0B',
  rag: '#C084FC',
  'vs code': '#007ACC',
  'ai agents': '#A78BFA',
  github: '#F4F4F6',
  langgraph: '#34D399',
  pinecone: '#38BDF8',
  groq: '#F97316',
  tavily: '#60A5FA'
};

export function SkillIcon({ iconKey, color, size = 18 }: SkillIconProps) {
  const key = iconKey.toLowerCase();
  const resolvedColor = color ?? DEFAULT_COLORS[key] ?? '#e4e4e7';
  const style = { color: resolvedColor, width: size, height: size, flexShrink: 0 as const };

  switch (key) {
    case 'cpp':
      return <SiCplusplus style={style} />;
    case 'java':
    case 'java 17':
      return <FaJava style={style} />;
    case 'python':
      return <SiPython style={style} />;
    case 'javascript':
      return <SiJavascript style={style} />;
    case 'typescript':
      return <SiTypescript style={style} />;
    case 'html':
      return <SiHtml5 style={style} />;
    case 'sql':
    case 'dbms':
      return <Database style={style} />;
    case 'stl':
      return <Layers style={style} />;
    case 'fastapi':
      return <SiFastapi style={style} />;
    case 'react':
      return <SiReact style={style} />;
    case 'next.js':
      return <SiNextdotjs style={style} />;
    case 'nodejs':
      return <SiNodedotjs style={style} />;
    case 'streamlit':
      return <SiStreamlit style={style} />;
    case 'langchain':
    case 'langgraph':
      return <SiLangchain style={style} />;
    case 'spring boot 3':
    case 'spring data jpa':
      return <SiSpringboot style={style} />;
    case 'junit':
      return <SiJunit5 style={style} />;
    case 'crewai':
      return <Bot style={style} />;
    case 'postgresql':
      return <SiPostgresql style={style} />;
    case 'mongodb':
      return <SiMongodb style={style} />;
    case 'chromadb':
      return <Boxes style={style} />;
    case 'faiss':
    case 'pinecone':
      return <Search style={style} />;
    case 'rag':
      return <BrainCircuit style={style} />;
    case 'agents':
    case 'ai agents':
      return <Sparkles style={style} />;
    case 'mcp':
      return <Workflow style={style} />;
    case 'pytorch':
      return <SiPytorch style={style} />;
    case 'huggingface':
      return <SiHuggingface style={style} />;
    case 'dsa':
      return <Binary style={style} />;
    case 'systemdesign':
      return <Server style={style} />;
    case 'oop':
      return <Code2 style={style} />;
    case 'networking':
      return <Network style={style} />;
    case 'os':
      return <HardDrive style={style} />;
    case 'algorithms':
      return <SiGraphql style={style} />;
    case 'embedded':
      return <Cpu style={style} />;
    case 'microcontroller':
      return <Microchip style={style} />;
    case 'git':
      return <SiGit style={style} />;
    case 'github':
      return <SiGithub style={style} />;
    case 'n8n':
      return <SiN8N style={style} />;
    case 'vs code':
      return <TerminalSquare style={style} />;
    case 'h2':
      return <Database style={style} />;
    case 'groq':
      return <Zap style={style} />;
    case 'tavily':
      return <Globe style={style} />;
    default:
      return <Server style={style} />;
  }
}
