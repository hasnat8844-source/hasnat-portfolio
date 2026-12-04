import {
  BrainCircuit,
  Code2,
  Cpu,
  Eye,
  GitBranch,
  Layers3,
  ScanSearch,
  Smartphone,
  Terminal,
} from 'lucide-react'

export const skillGroups = [
  {
    name: 'Programming',
    description: 'Languages for building reliable software.',
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'C++', icon: Code2 },
      { name: 'JavaScript', icon: Code2 },
    ],
  },
  {
    name: 'Artificial Intelligence',
    description: 'Learning systems and intelligent applications.',
    skills: [
      { name: 'Machine Learning', icon: BrainCircuit },
      { name: 'Deep Learning', icon: Cpu },
      { name: 'Artificial Intelligence', icon: BrainCircuit },
    ],
  },
  {
    name: 'Computer Vision',
    description: 'Turning image and video data into useful insight.',
    skills: [
      { name: 'OpenCV', icon: Eye },
      { name: 'Image Processing', icon: ScanSearch },
      { name: 'Object Detection', icon: ScanSearch },
      { name: 'YOLO', icon: Eye },
    ],
  },
  {
    name: 'Frameworks & Tools',
    description: 'Tools for training, shipping, and collaborating.',
    skills: [
      { name: 'TensorFlow', icon: Layers3 },
      { name: 'PyTorch', icon: Cpu },
      { name: 'Flutter', icon: Smartphone },
      { name: 'React', icon: Code2 },
      { name: 'Git & GitHub', icon: GitBranch },
    ],
  },
]
