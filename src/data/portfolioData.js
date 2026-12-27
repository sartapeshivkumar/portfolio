export const PERSONAL_INFO = {
  fullName: 'Shivkumar Vinayak Sartape',
  displayName: 'Shivkumar Sartape',
  initials: 'SS',
  title: 'Java Full Stack Developer',
  heroHeading: "Hi, I'm Shivkumar Sartape",
  heroSubheading: 'Building scalable web applications with Java, Spring Boot and React.',
  heroDescription:
    'I am passionate about developing reliable software solutions, solving real-world problems and continuously exploring modern technologies.',
  location: 'Pune, Maharashtra, India',
  phone: '+91 9604622989',
  phoneHref: 'tel:+919604622989',
  email: 'sartapeshivkumar503@gmail.com',
  emailHref: 'mailto:sartapeshivkumar503@gmail.com',
  linkedin: 'https://linkedin.com/in/shivkumar-sartape',
  github: 'https://github.com/sartapeshivkumar',
  resumePath: '/Shivkumar_Sartape_Resume.pdf',
  summary:
    'Results-driven Java Full Stack Developer with hands-on experience in building scalable, responsive web applications using Java, Spring Boot, React.js and relational databases. Strong understanding of Software Development Life Cycle (SDLC), Agile methodologies, software architecture and REST API development. Skilled in writing clean, maintainable code, conducting testing and delivering end-to-end software solutions through internship experience and practical projects.',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Full Stack Engineering',
    description:
      'End-to-end application development pairing Spring Boot REST APIs with responsive React.js interfaces.',
  },
  {
    title: 'Relational Databases',
    description:
      'Schema normalization, indexing strategies, and complex queries across PostgreSQL and Oracle SQL.',
  },
  {
    title: 'Engineering Practices',
    description:
      'Strong foundation in SDLC, Agile/Scrum, OOP, Data Structures & Algorithms, debugging, and code reviews.',
  },
  {
    title: 'AI-Assisted Development',
    description:
      'Active interest in applying Generative AI, prompt engineering, and modern developer tooling responsibly.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    skills: ['Java', 'JavaScript ES6+', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    skills: ['React.js', 'HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: [
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'REST API Development',
      'Core Java',
      'JDBC',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    skills: ['PostgreSQL', 'Oracle SQL', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'Maven', 'Postman', 'Eclipse', 'Spring Tool Suite', 'VS Code'],
  },
  {
    id: 'architecture',
    title: 'Architecture & Methodologies',
    icon: 'Layers',
    skills: ['SDLC', 'Agile / Scrum', 'MVC Architecture', 'Object-Oriented Design'],
  },
  {
    id: 'competencies',
    title: 'Core Competencies',
    icon: 'CheckCircle2',
    skills: ['Data Structures and Algorithms', 'Debugging', 'Code Reviews'],
  },
  {
    id: 'ai',
    title: 'AI & Productivity',
    icon: 'Sparkles',
    skills: [
      'Generative AI Tools',
      'ChatGPT',
      'OpenAI Codex',
      'Prompt Engineering',
      'AI-Assisted Coding',
      'Code Generation',
      'Debugging',
      'Code Optimization',
      'Test Case Generation',
    ],
  },
];

export const EXPERIENCES = [
  {
    company: 'QSpiders',
    position: 'Java Full Stack Intern',
    duration: 'January 2026 – June 2026',
    location: 'Pune, India',
    responsibilities: [
      'Engineered RESTful web services and backend APIs using Spring Boot, Spring Data JPA and Hibernate.',
      'Applied Core Java multithreading and Object-Oriented Programming principles to build thread-safe backend service modules.',
      'Implemented efficient exception-handling structures.',
      'Designed and optimized relational databases using Oracle SQL.',
      'Worked with complex joins, indexing strategies and normalized schemas.',
      'Developed dynamic and responsive React.js frontends.',
      'Integrated frontend applications with RESTful endpoints using JavaScript ES6+, HTML5 and CSS3.',
    ],
    techStack: [
      'Core Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'Oracle SQL',
      'React.js',
      'JavaScript ES6+',
      'HTML5',
      'CSS3',
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'Full Stack', 'Spring Boot', 'React.js', 'PostgreSQL', 'AI'];

export const PROJECTS = [
  {
    id: 'prepai',
    title: 'PrepAI',
    subtitle: 'AI-Powered Interview Preparation Platform',
    type: 'Full Stack SaaS Web Application',
    icon: 'Sparkles',
    duration: 'April 2026 – September 2026',
    categories: ['Full Stack', 'Spring Boot', 'React.js', 'PostgreSQL', 'AI'],
    technologies: [
      'Java 17+',
      'Spring Boot 3',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'Hibernate',
      'React 18',
      'Tailwind CSS',
      'Recharts',
      'PostgreSQL',
      'Docker',
    ],
    description:
      'Built a full-stack SaaS platform to help students, fresh graduates, and job seekers prepare for technical interviews, HR/behavioral rounds, coding assessments, resume screening, and spoken communication in one dashboard.',
    features: [
      'AI mock interviews with role config & scoring',
      'Resume analyzer with PDF/TXT & JD matching',
      'Question generator across 14 core technologies',
      'Java DSA coding practice & custom input',
      'Communication coach with Web Speech API',
      'Performance analytics charts (Recharts)',
      'Personalized 7–30 day learning roadmaps',
      'Stateless JWT auth & RBAC (Student / Admin)',
      'Light/dark responsive React 18 interface',
    ],
    githubUrl: 'https://github.com/sartapeshivkumar/prepai',
    liveUrl: 'https://prepai-smoky-five.vercel.app',
  },
  {
    id: 'bms',
    title: 'Building Management System',
    type: 'Java Full Stack Web Application',
    icon: 'Building2',
    duration: 'August 2025 – January 2026',
    categories: ['Full Stack', 'Spring Boot', 'React.js', 'PostgreSQL'],
    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'PostgreSQL',
      'Spring Data JPA',
      'Hibernate',
      'JWT',
    ],
    description:
      'Built a full-stack web application to automate building operations and streamline communication between residents, staff and administrators.',
    features: [
      'Resident management',
      'Staff and administrator management',
      'Complaint tracking',
      'Automated task scheduling',
      '15+ RESTful API endpoints',
      'PostgreSQL database integration',
      'Role-Based Access Control (RBAC)',
      'Responsive React.js dashboards',
      'Authentication and authorization',
    ],
    githubUrl: 'https://github.com/sartapeshivkumar/BMS-Project',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Information Technology',
    institution: 'Siddhant College of Engineering, Pune',
    affiliation: 'Savitribai Phule Pune University (SPPU)',
    duration: '2022 – 2026',
    location: 'Pune, Maharashtra',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    field: 'Maharashtra State Board',
    institution: 'Mhalsakant Junior College',
    affiliation: 'Maharashtra State Board',
    duration: 'Higher Secondary',
    location: 'Pune, Maharashtra',
  },
];

export const TECH_EXPERIENCE_LIST = [
  {
    name: 'Java & Spring Boot',
    detail: 'REST APIs, Spring Data JPA, Hibernate, exception handling, and multithreading.',
  },
  {
    name: 'React.js Frontend',
    detail: 'Dynamic, responsive UIs with JavaScript ES6+, HTML5, CSS3, Flexbox, and Grid.',
  },
  {
    name: 'Relational Databases',
    detail: 'PostgreSQL and Oracle SQL with normalized schemas, complex joins, and indexing.',
  },
  {
    name: 'AI-Assisted Workflows',
    detail: 'Using ChatGPT, OpenAI Codex, and prompt engineering for code generation, debugging, optimization, and test cases.',
  },
];

export const TECH_EXPLORING_LIST = [
  {
    name: 'Artificial Intelligence & Generative AI',
    detail: 'Deepening understanding of how modern AI systems integrate into software products.',
  },
  {
    name: 'Microservices Architecture',
    detail: 'Studying service decomposition, inter-service communication, and resilient system design.',
  },
  {
    name: 'Apache Kafka',
    detail: 'Exploring event-driven architectures and asynchronous message streaming.',
  },
  {
    name: 'Modern Backend Engineering',
    detail: 'Learning scalable backend patterns, reliability practices, and cloud-ready design.',
  },
];
