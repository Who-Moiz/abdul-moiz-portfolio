import {
  Bot,
  BrainCircuit,
  Globe,
  Mail,
  FlaskConical,
  BarChart3,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import {
  GithubIcon,
  HuggingFaceIcon,
  LinkedinIcon,
} from '@/components/brand-icons'

type IconType = ComponentType<SVGProps<SVGSVGElement>>

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const CONTACT = {
  email: 'who.abdulmoiz@gmail.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/whomoiz/',
  github: 'https://github.com/Who-Moiz',
  huggingface: 'https://huggingface.co/Who-Moiz',
  location: 'Lahore, Pakistan',
}

export const SOCIALS: { label: string; href: string; icon: IconType }[] = [
  { label: 'LinkedIn', href: CONTACT.linkedin, icon: LinkedinIcon },
  { label: 'GitHub', href: CONTACT.github, icon: GithubIcon },
  { label: 'Hugging Face', href: CONTACT.huggingface, icon: HuggingFaceIcon },
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: Mail },
]

export const SKILL_GROUPS: { title: string; skills: string[] }[] = [
  {
    title: 'Programming',
    skills: ['Python', 'C', 'C++', 'SQL'],
  },
  {
    title: 'Artificial Intelligence',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'LSTM',
      'TensorFlow',
      'PyTorch (Learning)',
      'Generative AI',
    ],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
  {
    title: 'AI Tools',
    skills: [
      'ChatGPT',
      'Hugging Face',
      'AI Voice Cloning',
      'Image Generation',
      'Video Generation',
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      'Leadership',
      'Teamwork',
      'Communication',
      'Problem Solving',
      'Critical Thinking',
      'Time Management',
    ],
  },
]

export type Project = {
  title: string
  description: string
  tech: string[]
  comingSoon?: boolean
}

export const PROJECTS: Project[] = [
  {
    title: 'Voice Cloning using TensorFlow',
    description:
      'Implemented a deep learning based voice cloning system using TensorFlow inspired by modern research. Explored neural speech synthesis and voice generation techniques.',
    tech: ['TensorFlow', 'Python', 'Deep Learning'],
  },
  {
    title: 'AI Handwriting Generator (LSTM)',
    description:
      'Designed an LSTM-based deep learning model capable of converting digital text into multiple handwriting styles. The system generates realistic handwritten pages while preserving style consistency, showcasing sequence modeling and neural handwriting synthesis.',
    tech: ['Python', 'TensorFlow', 'LSTM', 'Deep Learning'],
  },
  {
    title: 'HR Hiring Management System',
    description:
      'Developed an object-oriented HR management system in C++ for managing candidates, recruitment workflows, interviews, and hiring processes.',
    tech: ['C++', 'Object Oriented Programming'],
  },
]

export const SERVICES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'AI Workflow Automation',
    description: 'Build automation solutions using modern AI tools.',
    icon: Bot,
  },
  {
    title: 'Machine Learning Projects',
    description: 'Develop intelligent ML-based applications.',
    icon: BrainCircuit,
  },
  {
    title: 'AI Assisted Web Applications',
    description: 'Create modern websites enhanced with AI features.',
    icon: Globe,
  },
  {
    title: 'Research & Experimentation',
    description:
      'Prototype and experiment with Deep Learning, NLP, and Generative AI models.',
    icon: FlaskConical,
  },
  {
    title: 'Data Analysis',
    description: 'Data preprocessing, visualization, and AI experimentation.',
    icon: BarChart3,
  },
]

export const EXPERIENCE = [
  {
    company: 'EffiMize Pro (Taxicode UK)',
    role: 'Customer Support & Operations Executive',
    period: 'Recent',
    responsibilities: [
      'Managed customer support operations.',
      'Worked with Freshdesk.',
      'Coordinated with UK clients and drivers.',
      'Solved booking and reassignment issues.',
      'Maintained smooth operational workflows.',
      'Demonstrated leadership under high-pressure situations.',
      'Improved communication and problem-solving skills.',
    ],
  },
]
