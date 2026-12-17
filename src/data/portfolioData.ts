import type {
  ProfileImageFocus,
  ProfileImageZoom,
  SkillCategory,
  SkillItem,
} from '../utils/portfolioLogic';

export const DEFAULT_PROFILE_IMAGE =
  '/assets/santhosh-profile.webp';

export const PROJECT_ASSETS = {
  carbonAnomaly: '/src/assets/images/carbon_anomaly_visual_1794895506765.jpg',
  expenseLedger: '/src/assets/images/expense_ledger_visual_1794895508261.jpg',
};

export interface EditableLinksConfig {
  githubProfile: string;
  leetcodeProfile: string;
  hackerrankProfile: string;
  fixnearRepo: string;
  fixnearDemo: string;
  carbonRepo: string;
  expenseRepo: string;
  certPythonUrl: string;
  certAiUrl: string;
  certGenAiUrl: string;
  customProfileImage: string;
  profileImageFocus: ProfileImageFocus;
  profileImageZoom: ProfileImageZoom;
  framingMigratedV2?: boolean;
  letterboxTrimmed?: boolean;
}

export const DEFAULT_EDITABLE_LINKS: EditableLinksConfig = {
  githubProfile: 'https://github.com/santhosh-1o',
  leetcodeProfile: '',
  hackerrankProfile: '',
  fixnearRepo: 'https://github.com/santhosh-1o/FixNear',
  fixnearDemo: '',
  carbonRepo: '',
  expenseRepo: '',
  certPythonUrl: '',
  certAiUrl: '',
  certGenAiUrl: '',
  customProfileImage: '',
  profileImageFocus: 'center',
  profileImageZoom: '1x',
  framingMigratedV2: true,
  letterboxTrimmed: false,
};

export const PERSONAL_INFO = {
  name: 'Santhosh A',
  title: 'Python Full Stack Developer',
  secondaryTitle: 'Computer Science and Engineering Graduate',
  location: 'Tamil Nadu, India',
  phone: '+91 6380913452',
  email: 'santhoshanbarasan6@gmail.com',
  linkedin: 'https://www.linkedin.com/in/santhosh-a-263aa92a3',
  availability: 'Available for Work',
  careerObjective:
    'A highly motivated and dedicated graduate seeking an entry-level opportunity to apply technical knowledge and contribute to organizational growth while improving skills.',
  heroDescription:
    'I build responsive, scalable and user-focused web applications using Python, Django, React and modern web technologies. I am passionate about solving real-world problems through software development.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  'I am a Computer Science and Engineering graduate from Nehru Institute of Technology with a passion for full-stack development and software engineering.',
  'I enjoy developing responsive user interfaces, building REST APIs, managing databases and creating practical applications that solve real-world problems.',
  'As an aspiring software developer, I am seeking an entry-level opportunity where I can contribute my technical knowledge, collaborate with experienced professionals and continuously improve my skills.',
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'cs-graduate',
    icon: 'graduation',
    title: 'Computer Science Graduate',
    detail: 'B.E. Computer Science and Engineering, Class of 2026.',
    fullWidth: false,
  },
  {
    id: 'python-fullstack',
    icon: 'code',
    title: 'Python Full Stack Developer',
    detail: 'Django, Django REST Framework, React JS, and relational databases.',
    fullWidth: false,
  },
  {
    id: 'problem-solver',
    icon: 'lightbulb',
    title: 'Passionate Problem Solver',
    detail: 'Focused on practical web systems that address real everyday workflows.',
    fullWidth: false,
  },
  {
    id: 'continuous-learner',
    icon: 'book',
    title: 'Continuous Learner',
    detail:
      'Consistently sharpening backend architecture, frontend craft, and applied AI skills.',
    fullWidth: false,
  },
  {
    id: 'open-to-work',
    icon: 'briefcase',
    title: 'Open to Work',
    detail:
      'Seeking entry-level software development and full-stack developer roles.',
    fullWidth: true,
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming and Backend',
  'Frontend',
  'Databases',
  'Tools',
];

export const HERO_TECH_STACK_NAMES = [
  'Python',
  'Django',
  'Django REST Framework',
  'JavaScript',
  'React JS',
  'MySQL',
  'Git',
] as const;

export const SKILLS_LIST: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming and Backend',
    summary: 'Core backend logic, scripting, and application development',
  },
  {
    name: 'Django',
    category: 'Programming and Backend',
    summary: 'Structured MVT web backend, ORM, and admin systems',
  },
  {
    name: 'Django REST Framework',
    category: 'Programming and Backend',
    summary: 'Serializers, role permissions, and RESTful API endpoints',
  },
  {
    name: 'REST APIs',
    category: 'Programming and Backend',
    summary: 'Stateless request-response architecture and JSON contracts',
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    summary: 'Semantic markup and accessible document structure',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    summary: 'Responsive grids, modern layouts, and visual styling',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    summary: 'DOM interactivity, async workflows, and ES6+ logic',
  },
  {
    name: 'Bootstrap',
    category: 'Frontend',
    summary: 'Rapid responsive layout components and grid utilities',
  },
  {
    name: 'React JS',
    category: 'Frontend',
    summary: 'Component-driven SPA interfaces and state management',
  },
  {
    name: 'MySQL',
    category: 'Databases',
    summary: 'Structured relational schemas and SQL querying',
  },
  {
    name: 'SQLite',
    category: 'Databases',
    summary: 'Lightweight relational persistence for full-stack apps',
  },
  {
    name: 'Git',
    category: 'Tools',
    summary: 'Branching, version history, and source control',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    summary: 'Repository hosting and collaborative code workflows',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    summary: 'Primary IDE with debugging and linting extensions',
  },
  {
    name: 'Vite',
    category: 'Tools',
    summary: 'Fast modern frontend bundling and dev server',
  },
  {
    name: 'npm',
    category: 'Tools',
    summary: 'Dependency management and build scripts',
  },
];

export type ProjectId = 'fixnear' | 'carbon-credit' | 'expense-tracker';

export const FIXNEAR_DATA = {
  id: 'fixnear' as const,
  title: 'FixNear — Local Technician Booking and Service Tracking Platform',
  shortTitle: 'FixNear',
  category: 'Full-Stack Web Application',
  status: 'In Development',
  defaultRepoUrl: 'https://github.com/santhosh-1o/FixNear',
  description:
    'FixNear is a full-stack web application that helps customers find and book local technicians for different services. Customers can create bookings, technicians can accept requests and update service progress, and administrators can manage users and technician verification.',
  cardHighlights: [
    'Customer, technician and admin roles.',
    'Service booking and status tracking.',
    'Technician availability and verification.',
    'Notifications and dashboards.',
  ],
  cardTechnologies: [
    'React JS',
    'JavaScript',
    'Python',
    'Django',
    'Django REST Framework',
    'SQLite',
    'JWT Authentication',
    'Axios',
    'Vite',
  ],
  stack: [
    'React JS',
    'JavaScript',
    'Vite',
    'React Router',
    'Axios',
    'Python',
    'Django',
    'Django REST Framework',
    'SQLite',
    'JWT Authentication',
    'SimpleJWT',
    'Gmail SMTP',
    'Razorpay integration under development',
  ],
  technologyGroups: [
    {
      label: 'Frontend',
      items: ['React JS', 'JavaScript', 'Vite', 'React Router', 'Axios'],
    },
    {
      label: 'Backend',
      items: ['Python', 'Django', 'Django REST Framework'],
    },
    {
      label: 'Database',
      items: ['SQLite'],
    },
    {
      label: 'Other',
      items: [
        'JWT Authentication',
        'SimpleJWT',
        'Gmail SMTP',
        'Razorpay integration under development',
      ],
    },
  ],
  detailFeatures: [
    {
      title: 'User registration and login',
      description:
        'Customers, technicians and administrators can register and sign in with separate role-based permissions.',
    },
    {
      title: 'JWT authentication',
      description:
        'Uses SimpleJWT access and refresh tokens so API requests from the React frontend stay authenticated.',
    },
    {
      title: 'Password reset and username recovery',
      description:
        'Sends password reset and username recovery emails through Gmail SMTP when users need account access.',
    },
    {
      title: 'Technician discovery and verification',
      description:
        'Customers can browse available local technicians while administrators review and verify technician accounts.',
    },
    {
      title: 'Booking creation and management',
      description:
        'Customers select a service, choose a technician and submit booking details from the web interface.',
    },
    {
      title: 'Booking acceptance and rejection',
      description:
        'Technicians manage their availability and accept or reject incoming booking requests.',
    },
    {
      title: 'Booking status tracking',
      description:
        'Customers and technicians can follow each booking step by step from request through completion.',
    },
    {
      title: 'Automatic booking expiry',
      description:
        'Unanswered requests expire automatically after the waiting window so bookings do not stay stuck.',
    },
    {
      title: 'Notifications',
      description:
        'Users receive updates when a booking is created, accepted, updated or completed.',
    },
    {
      title: 'Role-based dashboards',
      description:
        'Dedicated views give customers, technicians and administrators quick access to their own tasks.',
    },
    {
      title: 'Complaints and reviews',
      description:
        'Customers can rate and review completed services or log complaints for administrator follow-up.',
    },
    {
      title: 'Automated backend testing',
      description:
        'Backend test cases verify authentication, booking workflows and role-based API rules.',
    },
  ],
  paymentsNote:
    'Cash on Delivery and Razorpay payment integration are currently under development.',
  howItWorks:
    'The React frontend sends authenticated API requests through Axios to the Django REST Framework backend. Business logic validates user roles, handles booking updates and expiry rules, sends account emails via Gmail SMTP, and stores application data in SQLite.',
  architectureSteps: [
    'React Frontend',
    'Axios',
    'Django REST API',
    'Business Logic',
    'SQLite Database',
  ],
  workflowSteps: [
    'Booking Requested',
    'Accepted',
    'On the Way',
    'Started',
    'Completed',
  ],
};

export interface SecondaryProjectItem {
  id: 'carbon-credit' | 'expense-tracker';
  title: string;
  category: string;
  status: string;
  description: string;
  features: string[];
  technologies: string[];
  howItWorks: string;
  riskLabels?: string[];
}

export const SECONDARY_PROJECTS: SecondaryProjectItem[] = [
  {
    id: 'carbon-credit',
    title: 'Carbon Credit Fraud Detection System',
    category: 'Machine Learning Project',
    status: 'Completed',
    description:
      'Built a machine learning project using the Isolation Forest algorithm to identify unusual carbon credit records and classify them into different risk levels.',
    features: [
      'Anomaly detection',
      'Fraud risk identification',
      'Low-risk classification',
      'Medium-risk classification',
      'High-risk classification',
    ],
    technologies: ['Python', 'Machine Learning', 'Isolation Forest'],
    riskLabels: ['Low Risk', 'Medium Risk', 'High Risk'],
    howItWorks:
      'Carbon credit project records are processed in Python and evaluated with the Isolation Forest algorithm. Records that behave like typical entries are placed in the Low Risk group, while moderate and strong anomalies are separated into Medium Risk and High Risk categories for review.',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'Web Application',
    status: 'Completed',
    description:
      'Developed a web application using HTML, CSS and JavaScript to track income and expenses and view financial reports.',
    features: [
      'Add income',
      'Record expenses',
      'Track transactions',
      'View financial reports',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    howItWorks:
      'Users add income and expense entries through a simple browser form built with HTML, CSS and JavaScript. Each entry is added to the transaction list, totals are updated automatically, and users can review their overall income, spending and balance in simple financial reports.',
  },
];

export const EDUCATION_LIST = [
  {
    degree: 'B.E Computer Science and Engineering',
    institution: 'Nehru Institute of Technology',
    year: '2026',
    scoreLabel: 'CGPA',
    scoreValue: '7.50',
  },
  {
    degree: 'Higher Secondary (XII)',
    institution: 'State Board of Tamil Nadu',
    year: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '54%',
  },
  {
    degree: 'SSLC (X)',
    institution: 'State Board of Tamil Nadu',
    year: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '73%',
  },
];

export const CERTIFICATIONS_LIST = [
  {
    id: 'certPythonUrl' as const,
    title: 'Python for Data Science & AI',
    platform: 'Coursera',
  },
  {
    id: 'certAiUrl' as const,
    title: 'Introduction to Artificial Intelligence',
    platform: 'Coursera',
  },
  {
    id: 'certGenAiUrl' as const,
    title: 'Generative AI: Introduction and Applications',
    platform: 'Coursera',
  },
];
