export const profile = {
  name: 'Sai Teja Vadagam',
  shortName: 'STV',
  title: 'Java Full Stack Developer',
  roles: [
    'Java Full Stack Developer',
    'Spring Boot Backend Engineer',
    'React & REST API Developer',
    'CS Graduate · B.Tech 2025',
  ],
  location: 'Hyderabad, Telangana, India',
  email: 'saitejavadagam@gmail.com',
  linkedin: 'https://linkedin.com/in/sai-teja-vadagam',
  linkedinDisplay: 'linkedin.com/in/sai-teja-vadagam',
  github: 'https://github.com/saitejavadagam',
  githubDisplay: 'github.com/saitejavadagam',
  availability: 'Open to Java Full Stack & SDE roles',
  // Drop your photo in public/profile.jpg and set this to '/profile.jpg'
  photo: null,
  summary:
    'Computer Science graduate (CGPA 8.94) focused on Java, Spring Boot, SQL databases, and React. I build reliable backend APIs and clean web interfaces, and I enjoy solving algorithmic problems—with 1,600+ solved on LeetCode (Top 1%).',
  education: {
    institution: 'Anurag University',
    degree: 'B.Tech in Computer Science and Engineering',
    cgpa: '8.94',
    period: 'Oct 2021 – May 2025',
    location: 'Hyderabad, Telangana',
  },
}

export const metrics = [
  {
    value: 1600,
    suffix: '+',
    decimals: 0,
    label: 'LeetCode Solved',
    detail: 'Top 1% globally',
  },
  {
    value: 4300,
    suffix: '+',
    decimals: 0,
    label: 'Total DSA Problems',
    detail: 'LeetCode, CodeChef, GFG',
  },
  {
    value: 8.94,
    suffix: '',
    decimals: 2,
    label: 'B.Tech CGPA',
    detail: 'Anurag University',
  },
  {
    value: 50,
    suffix: '+ RPS',
    decimals: 0,
    label: 'Load Tested',
    detail: 'JMeter on Kubernetes',
  },
]

export const marqueeTech = [
  'Java',
  'Spring Boot',
  'REST APIs',
  'Microservices',
  'ReactJS',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'GraphQL',
  'Docker',
  'Kubernetes',
  'AWS Services',
  'CI/CD Pipelines',
  'Kotlin',
  'Python',
  'TensorFlow',
]

export const skillCategories = [
  {
    id: 'backend',
    name: 'Backend & APIs',
    shortName: 'Backend',
    description: 'REST APIs, microservices, caching, and server-side application logic.',
    skills: [
      'Spring Boot',
      'REST APIs',
      'Microservices Architecture',
      'Node.js',
      'Flask',
      'Redis',
      'GraphQL',
    ],
  },
  {
    id: 'languages',
    name: 'Languages',
    shortName: 'Languages',
    description: 'Core languages used for backend development, frontend work, and DSA.',
    skills: ['Java', 'Python', 'C++', 'JavaScript', 'SQL', 'Kotlin'],
  },
  {
    id: 'databases',
    name: 'Databases & Storage',
    shortName: 'Databases',
    description: 'Schema design, indexing, and SQL query performance tuning.',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Database Indexing',
      'Query Optimization',
    ],
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud',
    shortName: 'Cloud & DevOps',
    description: 'Containers, deployments, version control, and API testing.',
    skills: ['Docker', 'Kubernetes', 'Git', 'CI/CD Pipelines', 'AWS Services', 'Postman'],
  },
  {
    id: 'ai',
    name: 'AI & Computer Vision',
    shortName: 'AI & ML',
    description: 'Applied computer vision pipelines and multimodal LLM integration.',
    skills: ['TensorFlow', 'OpenCV', 'Multi-modal LLMs', 'Prompt Engineering'],
  },
]

export const projects = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    subtitle: 'Java Full Stack Microservices',
    roleTag: 'Featured',
    date: 'Jan 2026',
    featured: true,
    // Drop a real screenshot into public/screenshots/ecommerce.png and set screenshot: '/screenshots/ecommerce.png'
    screenshot: null,
    screenshotHint: '/screenshots/ecommerce.png',
    tech: ['Java', 'Spring Boot', 'ReactJS', 'MySQL', 'Docker', 'Kubernetes', 'JMeter'],
    summary:
      'Built a full-stack online store with Spring Boot services and a React frontend to handle concurrent catalog browsing, carts, and checkout transactions.',
    highlights: [
      'Built a full-stack web app with separate Spring Boot services for catalog browsing, cart state, and transactional checkout.',
      'Designed REST APIs and added MySQL indexes and query optimizations to keep response times steady under concurrent traffic.',
      'Containerized services with Docker, deployed to Kubernetes, and ran JMeter load tests up to 50+ RPS to spot bottlenecks.',
    ],
    stats: [
      { label: 'Throughput', value: '50+ RPS' },
      { label: 'Backend', value: 'Spring Boot' },
      { label: 'Deployment', value: 'Kubernetes' },
    ],
    repoUrl: 'https://github.com/saitejavadagam',
    demoUrl: 'https://github.com/saitejavadagam',
  },
  {
    id: 'family-connect',
    title: 'Family Connect',
    subtitle: 'Real-Time Android Location Tracker',
    roleTag: 'Mobile App',
    date: 'Aug 2026',
    featured: false,
    screenshot: null,
    screenshotHint: '/screenshots/family-connect.png',
    tech: ['Kotlin', 'Firebase', 'OpenStreetMap', 'Android Studio'],
    summary:
      'Android app that lets family groups share and sync live map locations in real time while keeping background battery and memory usage low.',
    highlights: [
      'Built a real-time location sharing app allowing multi-user groups to stay updated on a live map with low delay.',
      'Used Firebase Realtime Database and event-driven updates to store and sync concurrent user positions.',
      'Wrote asynchronous background tasks in Kotlin with memory and battery optimizations for smooth client performance.',
    ],
    stats: [
      { label: 'Sync', value: 'Firebase RTDB' },
      { label: 'Maps', value: 'OpenStreetMap' },
      { label: 'Platform', value: 'Android / Kotlin' },
    ],
    repoUrl: 'https://github.com/saitejavadagam',
    demoUrl: 'https://github.com/saitejavadagam',
  },
  {
    id: 'multimodal-scene-narrator',
    title: 'Multimodal Scene Narrator',
    subtitle: 'Vision & LLM Assistive Pipeline',
    roleTag: 'AI / Vision',
    date: 'Feb 2025',
    featured: false,
    screenshot: null,
    screenshotHint: '/screenshots/scene-narrator.png',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'DeepSeek-r1', 'LLaVA'],
    summary:
      'Real-time camera pipeline that detects objects in video frames and uses multimodal LLMs to generate short spoken descriptions for accessibility.',
    highlights: [
      'Built a continuous frame-processing pipeline in OpenCV for live scene analysis and object classification.',
      'Connected DeepSeek-r1 and LLaVA to turn detected object streams into brief spoken audio descriptions.',
      'Tuned the Python and TensorFlow pipeline to reach 87% accuracy on computer vision evaluation tasks.',
    ],
    stats: [
      { label: 'Accuracy', value: '87%' },
      { label: 'Models', value: 'DeepSeek-r1 / LLaVA' },
      { label: 'Stack', value: 'Python / OpenCV' },
    ],
    repoUrl: 'https://github.com/saitejavadagam',
    demoUrl: 'https://github.com/saitejavadagam',
  },
]

export const achievements = [
  {
    id: 'dsa',
    category: 'Competitive Programming',
    badge: 'Top 1% Global',
    title: 'LeetCode Top 1% & 4,300+ DSA Problems',
    description:
      'Ranked in the Top 1% on LeetCode with 1,600+ problems solved and 4,300+ total DSA problems across LeetCode, CodeChef, and GeeksforGeeks. Holds a 2-Star CodeChef rating.',
    tags: ['LeetCode 1,600+', '4,300+ Total DSA', 'CodeChef 2-Star', 'GeeksforGeeks'],
    featured: true,
  },
  {
    id: 'internships',
    category: 'Virtual Internships',
    badge: 'Completed',
    title: 'Google, PwC & IBM Virtual Internships',
    description:
      'Completed Google virtual internship programs in Generative AI, Machine Learning Engineering, and Android Development, plus virtual programs with PwC (Cyber Risk) and IBM.',
    tags: ['Google GenAI', 'Google ML Eng.', 'Google Android', 'PwC Cyber Risk', 'IBM'],
    featured: false,
  },
  {
    id: 'cisco',
    category: 'Certifications',
    badge: 'Certified',
    title: 'Cisco Cybersecurity & Networking Essentials',
    description:
      'Earned Cisco certifications in Cybersecurity and Networking Essentials, covering networking fundamentals and security practices for cloud deployments.',
    tags: ['Cisco Cybersecurity', 'Networking Essentials', 'Network Security'],
    featured: false,
  },
]
