import { Project, ExperienceItem, SkillItem } from './types';

export const PERSONAL_INFO = {
  name: 'Amarjeet Kumar',
  title: 'Full-Stack Developer',
  subtitle: 'Full-Stack Developer bridging the gap between IT infrastructure and modern web development. Transitioning from IT Support with a deep understanding of system reliability and scalable architecture.',
  email: 'amarjeetkumar4659@gmail.com',
  linkedin: 'amarjeet-kumar',
  linkedinUrl: 'https://linkedin.com/in/amarjeet-kumar',
  github: 'amarjeet-codes',
  githubUrl: 'https://github.com/amarjeet-codes',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlrZu2K8OSmJqewYS4C7h3whd7PrHAj3SdsYiJHsR3vHm77AMKtFNiBHGjIpBfeb3HnjfZ07LzEM8eisefdgjJEqaB9ZQoeo2dnFW2yq0Trg316oiPiYhBcIBd1f5Ucfly9rY9ECRvsLH3SIDUi_-thR99gY8XEVrbhxAUQXrESreAdLDbGrU-D9fPcFPcJC7etf8QwDa28wdrW_G5wHOR-Z4IaQyU9SDPbFb4fJDujaQm482J98PnVJioNbAwgawtkhtF3evcazuvBMU',
  availability: 'AVAILABLE FOR NEW OPPORTUNITIES',
  aboutText: "My journey began in the trenches of IT Support, where I spent 6 months troubleshooting complex network issues and managing infrastructure. This foundation gives me a unique edge in Full-Stack development: I don't just write code; I design systems with deployment, security, and scalability at their core.",
  quote: '"My background in IT Support ensures that every application I build is production-ready and architecturally sound from day one."'
};

export const PROJECTS: Project[] = [
  {
    id: 'eworker',
    title: 'E-Worker App',
    subtitle: 'Gig Marketplace & Service Dispatcher',
    description: 'A dual-sided marketplace connecting service seekers with local gig workers. Optimized for real-time interaction and secure transactions.',
    fullDescription: 'E-Worker App is an enterprise-grade service dispatcher that enables gig workers to register skills, accept real-time service requests, track location, and secure instant payments. Built with a modular MERN architecture and WebSocket messaging for real-time job dispatches.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYRyELweyapzlkZnbOm5FcH8xIvKcypi4uWYfrPToO6Dagyf2eCpfcOatONJa6zU71zoyutdj51r04IB7EE9u9i0kK-6iiTOu5al_sOu3m7VtFCT_ibZ1s_0F9powJCujhHsOx3pQTFLTqGFV1v7wfms9zOV-_ZmrdzeBqd_3BPqnmZ7ULbx-b6SufnukwQhJFnZHs-f4uOsF6LLN1qbsqF6DVmrkCHYgqBkOisRLasK0SFQ_BHhz8Xg',
    tags: ['React', 'Node.js', 'MongoDB'],
    actionLabel: 'View Case Study',
    actionType: 'case-study',
    metrics: [
      { label: 'Latency', value: '< 120ms' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Active Jobs', value: '500+/day' }
    ],
    features: [
      'Dual-sided buyer and provider user management',
      'Real-time job dispatch and status updates via WebSockets',
      'Location-based worker discovery and route calculation',
      'Role-based security authentication with JWT',
      'Optimized MongoDB indexing for high-frequency queries'
    ],
    githubUrl: 'https://github.com/amarjeet-codes/e-worker-app',
    liveUrl: 'https://eworker-demo.amarjeet.dev'
  },
  {
    id: 'notesharing',
    title: 'Notes Sharing App',
    subtitle: 'Real-Time Collaborative Markdown Workspace',
    description: 'A collaborative productivity tool allowing users to create, share, and edit documents in real-time with version control.',
    fullDescription: 'Notes Sharing App brings team note-taking into a ultra-responsive collaborative canvas. Features live sync, markdown parsing, folder organization, instantaneous search, and document permission controls.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU4RmIOtLbZlz3oS_R9JtJ5wDQGTmD-XdaLXqrfiJKSrV2HJ4fQdJZe9lRL4WXbc7EQD3LvPrvDsicHLW7JvJoRSIkgdORDwI_sLDcpUlSKnQjDpxQDoe4SyEec17sqxPIkUPw2_UtwaQZLIlamCl5qm8BSwvOkyaah3rnLBxihmP2Lwy45WpeuYBJrT5MpuQBfUURCmG4kr7L8DCnZGG39SMU9V4FZJdx6Xe_1O0uzZUeBix11J3jhw',
    tags: ['MERN', 'Express', 'Tailwind'],
    actionLabel: 'Live Demo',
    actionType: 'live-demo',
    metrics: [
      { label: 'Sync Speed', value: 'Real-time' },
      { label: 'Markdown', value: 'Full GFM' },
      { label: 'Export', value: 'PDF / MD' }
    ],
    features: [
      'Interactive live document workspace with previewer',
      'Dynamic tagging, category filtering, and instant search',
      'Express backend API with clean controller abstraction',
      'Version history snapshots and document fork/sharing',
      'Dark/Light glassmorphism user interface design'
    ],
    githubUrl: 'https://github.com/amarjeet-codes/notes-sharing-app',
    liveUrl: 'https://notes-sharing.amarjeet.dev'
  },
  {
    id: 'musicplayer',
    title: 'Music Player App',
    subtitle: 'Futuristic Web Audio Player & Synth',
    description: 'A lightweight, high-performance audio player with a focus on immersive UI, custom playlists, and smooth transitions.',
    fullDescription: 'Aurora Beats Music Player App combines HTML5 Web Audio API, dynamic audio visualizers, custom synth generation, and responsive gesture-based controls into a sleek dark glassmorphism layout.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmCTW6wVBxRWYpl1enz-I_g9Ix9yVDabMVEpjo88SJltsMjIAzzgg3Yy6JYBb-lFFE6x_pYDfnZAFJ_YSLb6MUlkR597hg3dP0O6QyBclmOirTNyZS-Fkv6WRJrcDBM8UVr6mKvX6yLS_-m4O4jGXMItAWalphh_uOnHhgYeAtzI3bCS9VpV-Vg78kg6GLxZU67DjEoJsB0rkQ0hPnLD4I5KTVBvm3jgpuem0dlIQnUjMYqCPuVc7H3Q',
    tags: ['JS', 'HTML5 Audio', 'CSS3'],
    actionLabel: 'Check Code',
    actionType: 'music-player',
    metrics: [
      { label: 'Audio Engine', value: 'Web Audio API' },
      { label: 'FPS', value: '60 FPS Canvas' },
      { label: 'Size', value: '< 45KB Gzip' }
    ],
    features: [
      'Dynamic frequency waveform visualizer',
      'Procedural sound synthesizer (Sine, Square, Sawtooth, Triangle)',
      'Custom track list management with loop & shuffle modes',
      'Zero-dependency high performance JavaScript audio pipeline',
      'Volume boost, equalizer simulation, and keyboard navigation'
    ],
    githubUrl: 'https://github.com/amarjeet-codes/aurora-beats-player',
    liveUrl: 'https://aurora-beats.amarjeet.dev'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: 'IT Support Specialist',
    period: '6 Months',
    type: 'support',
    description: 'Leveraged infrastructure knowledge to optimize system performance and provide high-level technical assistance.',
    highlights: [
      'System Architecture & Network Troubleshooting',
      'Infrastructure Management & Security Protocols',
      'Rapid Problem Solving in High-Pressure Environments'
    ],
    badgeColor: 'secondary'
  },
  {
    title: 'Full-Stack Development',
    period: 'Active',
    type: 'dev',
    description: 'Crafting modern web applications using the MERN stack with a focus on clean code and user-centric design.',
    highlights: [
      'MERN Stack (MongoDB, Express, React, Node)',
      'RESTful API Design & Integration',
      'Modern UI/UX with Tailwind CSS'
    ],
    badgeColor: 'primary'
  }
];

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'HTML5', category: 'frontend', level: 95, experience: 'Expert', isPrimary: true },
  { name: 'CSS3', category: 'frontend', level: 92, experience: 'Expert', isPrimary: true },
  { name: 'JavaScript', category: 'frontend', level: 90, experience: 'Advanced', isPrimary: true },
  { name: 'React', category: 'frontend', level: 88, experience: 'Advanced', isPrimary: true },
  { name: 'Tailwind', category: 'frontend', level: 94, experience: 'Expert', isPrimary: true },
  { name: 'TypeScript', category: 'frontend', level: 85, experience: 'Proficient' },

  // Backend
  { name: 'Node.js', category: 'backend', level: 88, experience: 'Advanced', isPrimary: true },
  { name: 'Express', category: 'backend', level: 90, experience: 'Advanced', isPrimary: true },
  { name: 'REST APIs', category: 'backend', level: 92, experience: 'Expert', isPrimary: true },
  { name: 'Authentication', category: 'backend', level: 86, experience: 'Proficient', isPrimary: true },
  { name: 'WebSockets', category: 'backend', level: 80, experience: 'Proficient' },

  // Infrastructure
  { name: 'MongoDB', category: 'infrastructure', level: 85, experience: 'Proficient', isPrimary: true },
  { name: 'SQL', category: 'infrastructure', level: 82, experience: 'Proficient', isPrimary: true },
  { name: 'Git/GitHub', category: 'infrastructure', level: 90, experience: 'Advanced', isPrimary: true },
  { name: 'IT Support', category: 'infrastructure', level: 95, experience: 'Expert (6 mos)', isPrimary: true },
  { name: 'Network Config', category: 'infrastructure', level: 88, experience: 'Advanced' }
];
