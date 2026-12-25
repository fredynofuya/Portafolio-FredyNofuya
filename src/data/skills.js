import {
  SiPython, SiJavascript, SiMysql, SiCplusplus,
  SiReact, SiHtml5, SiCss3, SiTailwindcss, SiVite,
  SiNodedotjs, SiExpress, SiSpringboot, SiApachemaven,
  SiMongodb, SiFirebase, SiAwsamplify, SiSupabase,
  SiGit, SiGithub, SiDocker, SiArduino, SiEspressif,
  SiClaude, SiOpenai, SiGithubcopilot, SiGooglegemini, SiMake,
} from 'react-icons/si';
import { FaDatabase, FaServer, FaMicrochip, FaCode, FaJava, FaBrain, FaRobot } from 'react-icons/fa';
import { GiWhaleTail } from 'react-icons/gi';
import { VscTools } from 'react-icons/vsc';

export const skills = [
  {
    category:    'Lenguajes de Programación',
    category_en: 'Programming Languages',
    categoryIcon: FaCode,
    items: [
      { name: 'Python',     icon: SiPython,     color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'SQL',        icon: FaDatabase,   color: '#00758F' },
      { name: 'C/C++',      icon: SiCplusplus,  color: '#00599C' },
      { name: 'Java',       icon: FaJava,       color: '#ED8B00' },
    ],
  },
  {
    category:    'Frontend',
    category_en: 'Frontend',
    categoryIcon: SiHtml5,
    items: [
      { name: 'React',        icon: SiReact,       color: '#61DAFB' },
      { name: 'HTML5',        icon: SiHtml5,       color: '#E34F26' },
      { name: 'CSS3',         icon: SiCss3,        color: '#1572B6' },
      { name: 'Vite',         icon: SiVite,        color: '#646CFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      
    ],
  },
  {
    category:    'Backend',
    category_en: 'Backend',
    categoryIcon: FaServer,
    items: [
      { name: 'Node.js',     icon: SiNodedotjs,   color: '#68A063' },
      { name: 'Express',     icon: SiExpress,     color: '#CCCCCC' },
      { name: 'Spring Boot', icon: SiSpringboot,  color: '#6DB33F' },
      { name: 'Maven',       icon: SiApachemaven, color: '#C71A36' },
      { name: 'REST APIs',   icon: FaServer,      color: '#FF6C37' },
    ],
  },
  {
    category:    'Bases de Datos & Nube',
    category_en: 'Databases & Cloud',
    categoryIcon: FaDatabase,
    items: [
      { name: 'MongoDB',     icon: SiMongodb,    color: '#47A248' },
      { name: 'MySQL',       icon: SiMysql,      color: '#4479A1' },
      { name: 'Firebase',    icon: SiFirebase,   color: '#FFCA28' },
      { name: 'Supabase',    icon: SiSupabase,   color: '#3ECF8E' },
      { name: 'AWS Amplify', icon: SiAwsamplify, color: '#FF9900' },

    ],
  },
  {
    category:    'Inteligencia Artificial',
    category_en: 'Artificial Intelligence',
    categoryIcon: FaBrain,
    items: [
      { name: 'Claude Code',    icon: SiClaude,         color: '#D97757' },
      { name: 'ChatGPT',        icon: SiOpenai,         color: '#412991' },
      { name: 'GitHub Copilot', icon: SiGithubcopilot,  color: '#E6EDF3' },
      { name: 'Kiro',           icon: FaRobot,          color: '#7C3AED' },
      { name: 'Make',           icon: SiMake,           color: '#6D00CC' },
      { name: 'Gemini',         icon: SiGooglegemini,   color: '#8E75B2' },
      { name: 'DeepSeek',      icon: GiWhaleTail,       color: '#4D6BFE' },
    ],
  },
  {
    category:    'Herramientas & Otros',
    category_en: 'Tools & Others',
    categoryIcon: VscTools,
    items: [
      { name: 'Git',    icon: SiGit,       color: '#F05032' },
      { name: 'GitHub', icon: SiGithub,    color: '#E6EDF3' },
      { name: 'Docker', icon: SiDocker,    color: '#2496ED' },
      { name: 'Arduino',icon: SiArduino,   color: '#00979D' },
      { name: 'ESP32',  icon: SiEspressif, color: '#E7352C' },
      { name: 'MATLAB', icon: FaMicrochip, color: '#0076A8' },
    ],
  },
];
