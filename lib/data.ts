import { Mail } from 'lucide-react'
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
  { label: 'Research', href: '#research' },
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
  { label: 'GitHub', href: CONTACT.github, icon: GithubIcon },
  { label: 'LinkedIn', href: CONTACT.linkedin, icon: LinkedinIcon },
  { label: 'Hugging Face', href: CONTACT.huggingface, icon: HuggingFaceIcon },
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: Mail },
]

export interface SkillGroup {
  title: string
  description: string
  iconKey: 'code' | 'brain' | 'layers' | 'eye' | 'wrench' | 'users'
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    description: 'Core languages used for AI experimentation and software development.',
    iconKey: 'code',
    skills: ['Python', 'C', 'C++', 'SQL'],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Supervised, unsupervised, and applied intelligent systems.',
    iconKey: 'brain',
    skills: [
      'Machine Learning',
      'NLP',
      'Generative AI',
      'Sentiment Analysis (VADER)',
      'TF-IDF & K-Means',
      'Isolation Forest',
    ],
  },
  {
    title: 'Deep Learning',
    description: 'Neural architectures for sequences, speech, and synthesis.',
    iconKey: 'layers',
    skills: [
      'Deep Learning',
      'TensorFlow',
      'PyTorch (Learning)',
      'LSTM',
      'RNN',
      'TrOCR',
    ],
  },
  {
    title: 'Computer Vision & Media',
    description: 'Object detection, visual pipelines, and multimodal automation.',
    iconKey: 'eye',
    skills: [
      'YOLOv8',
      'Small-Object Detection',
      'MediaPipe',
      'FFmpeg',
      'Whisper',
    ],
  },
  {
    title: 'Frameworks & Dev Tools',
    description: 'Libraries, data tooling, and everyday engineering workflow.',
    iconKey: 'wrench',
    skills: [
      'FastAPI',
      'Streamlit',
      'Pandas',
      'PySpark',
      'Git',
      'GitHub',
      'VS Code',
      'Jupyter Notebook',
      'Hugging Face',
    ],
  },
  {
    title: 'Software Engineering & Soft Skills',
    description: 'Object-oriented design, operations, and collaborative execution.',
    iconKey: 'users',
    skills: [
      'Object-Oriented Programming',
      'Problem Solving',
      'Leadership',
      'Teamwork',
      'Communication',
      'Critical Thinking',
      'Time Management',
    ],
  },
]

export interface ResearchItem {
  category: string
  title: string
  summary: string
  tags: string[]
  repoUrl?: string
  repoLabel?: string
}

export const RESEARCH_WORK: ResearchItem[] = [
  {
    category: 'Computer Vision',
    title: 'Small-Object Detection with YOLOv8n on VisDrone2019-DET',
    summary:
      'Comparative study evaluating pretrained versus fine-tuned YOLOv8n models on aerial drone imagery (VisDrone2019-DET) to improve small-object detection performance.',
    tags: ['YOLOv8', 'PyTorch', 'VisDrone', 'Fine-Tuning'],
    repoUrl: 'https://github.com/Who-Moiz/ai375-visdrone-yolov8',
    repoLabel: 'ai375-visdrone-yolov8',
  },
  {
    category: 'Sequence Modeling & OCR',
    title: 'Handwriting Synthesis (RNN/LSTM) & Optical Character Recognition',
    summary:
      'Explored neural handwriting generation converting digital text into multiple consistent handwritten styles using RNN/LSTM alongside Transformer-based OCR (TrOCR).',
    tags: ['RNN', 'LSTM', 'TrOCR', 'TensorFlow'],
    repoUrl: 'https://github.com/Who-Moiz/AI-Handwriting-text-Scribe',
    repoLabel: 'AI-Handwriting-text-Scribe',
  },
  {
    category: 'Speech Synthesis',
    title: 'Neural Voice Cloning Exploration with TensorFlow',
    summary:
      'Implemented a deep learning voice cloning prototype in TensorFlow inspired by modern speech synthesis research, exploring neural voice generation workflows.',
    tags: ['TensorFlow', 'Python', 'Speech Synthesis'],
  },
  {
    category: 'Multimodal AI & Data',
    title: 'Autonomous Media Pipelines & Audience Intelligence',
    summary:
      'Built end-to-end applied pipelines combining MediaPipe, Groq Whisper, Gemini, FastAPI, TF-IDF K-Means clustering, and Isolation Forest anomaly detection.',
    tags: ['FastAPI', 'MediaPipe', 'Whisper', 'Scikit-learn'],
    repoUrl: 'https://github.com/Who-Moiz/clipper-coom',
    repoLabel: 'clipper-coom',
  },
]

export const EDUCATION = [
  {
    degree: 'BS Artificial Intelligence',
    institution: 'University of Management and Technology (UMT), Lahore',
    period: '2023 – 2027',
    status: 'Expected',
    details: 'Completed 6 of 8 semesters focusing on Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, and Software Engineering.',
    progressPercent: 75,
  },
]

export const EXPERIENCE = [
  {
    company: 'EffiMize Pro (Taxicode UK)',
    role: 'Customer Support & Operations Executive',
    period: 'Recent',
    responsibilities: [
      'Managed customer support operations using Freshdesk.',
      'Coordinated directly with UK clients and drivers to resolve booking and reassignment issues.',
      'Maintained reliable operational workflows under high-pressure conditions.',
      'Strengthened communication, leadership, and real-time problem-solving skills.',
    ],
  },
]

export const HIGHLIGHT_METRICS = [
  { value: 'UMT', label: 'BS Artificial Intelligence' },
  { value: '6 / 8', label: 'Semesters Completed' },
  { value: '2027', label: 'Expected Graduation' },
  { value: 'Open', label: 'For AI Internships & Collabs' },
]
