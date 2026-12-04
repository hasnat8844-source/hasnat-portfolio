import {
  BrainCircuit,
  Code2,
  Cpu,
  Eye,
  GitBranch,
  Layers3,
  ScanSearch,
  Terminal,
} from 'lucide-react'

export const skillGroups = [
  {
    name: 'Programming',
    description: 'The programming language used across my AI and machine-learning projects.',
    skills: [{ name: 'Python', icon: Terminal }],
  },
  {
    name: 'AI & machine learning',
    description: 'Methods and concepts used in coursework and documented projects.',
    skills: [
      { name: 'Machine Learning', icon: BrainCircuit },
      { name: 'Deep Learning', icon: Cpu },
      { name: 'Natural Language Processing', icon: ScanSearch },
      { name: 'Computer Vision', icon: Eye },
      { name: 'Data Preprocessing', icon: Layers3 },
      { name: 'Model Evaluation', icon: BrainCircuit },
    ],
  },
  {
    name: 'Frameworks & libraries',
    description: 'Libraries named in the supplied background and public project documentation.',
    skills: [
      { name: 'TensorFlow', icon: Cpu },
      { name: 'PyTorch', icon: Cpu },
      { name: 'Keras', icon: Layers3 },
      { name: 'scikit-learn', icon: BrainCircuit },
      { name: 'XGBoost', icon: BrainCircuit },
      { name: 'OpenCV', icon: Eye },
      { name: 'NumPy', icon: Layers3 },
      { name: 'Pandas', icon: Layers3 },
      { name: 'SciPy', icon: Layers3 },
      { name: 'Matplotlib', icon: Layers3 },
      { name: 'Seaborn', icon: Layers3 },
      { name: 'NLTK', icon: ScanSearch },
      { name: 'MediaPipe', icon: Eye },
    ],
  },
  {
    name: 'Web Development',
    description: 'Responsive web interfaces built with React, JavaScript, HTML, and CSS.',
    skills: [
      { name: 'React', icon: Code2 },
      { name: 'JavaScript', icon: Code2 },
      { name: 'HTML', icon: Code2 },
      { name: 'CSS', icon: Code2 },
    ],
  },
  {
    name: 'App Development',
    description: 'Cross-platform mobile app development with Flutter, including internship contributions to AI-powered app features.',
    skills: [{ name: 'Flutter App Development', icon: Code2 }],
  },
  {
    name: 'Tools & Platforms',
    description: 'Development environments and version-control tools from the supplied background.',
    skills: [
      { name: 'Jupyter Notebook', icon: Terminal },
      { name: 'Google Colab', icon: Terminal },
      { name: 'VS Code', icon: Code2 },
      { name: 'Git & GitHub', icon: GitBranch },
    ],
  },
]
