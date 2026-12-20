export interface ProjectItem {
  id: string;
  title: string;
  category: 'ai' | 'systems';
  categoryLabel: string;
  period: string;
  summary: string;
  details: string;
  technologies: string[];
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  accent: 'indigo' | 'teal' | 'amber' | 'rose' | 'sky' | 'emerald';
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  level: number;
  barColor: string;
}

export const RESUME_PDF_URL = '/assets/aistudio/Mridula_p_Resume__2__25b1bf91.pdf';
export const PROFILE_PHOTO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-11_at_8.15.30_AM_8d99d2f1.jpeg';

export const PERSONAL_INFO = {
  name: 'Mridula P',
  headlineRole: 'Computer Science & Engineering · Resume & Portfolio',
  email: 'bibi.p1402@gmail.com',
  phone: '8951402894',
  phoneFormatted: '+91 89514 02894',
  location: 'Anandpura TC Palya, Bangalore',
  fullAddress: "42, Diyaa's Nest, 1st Main Road, Mukti Vinayaka Layout, Anandpura TC Palya, Bangalore",
  profileBio:
    'I consider myself a highly motivated individual with strong communication and interpersonal skills, known for building positive connections with people. Backed by multiple verified course certifications and leadership abilities, I aim to contribute to organizational growth while developing professionally.',
  defaultLinkedIn: 'https://www.linkedin.com/in/mridula-p',
  defaultGitHub: 'https://github.com/mridula-p',
};

export const KEY_METRICS = [
  {
    value: '2024 – 2028',
    label: 'B.E. Computer Science & Engineering',
    tone: 'indigo' as const,
  },
  {
    value: '6',
    label: 'Verified Course Certifications',
    tone: 'teal' as const,
  },
  {
    value: '2',
    label: 'Core Technical Projects',
    tone: 'amber' as const,
  },
  {
    value: '4',
    label: 'Languages Spoken',
    tone: 'rose' as const,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cnn-facial-emotion',
    title: 'Facial Emotion Detection with Convolutional Neural Networks',
    category: 'ai',
    categoryLabel: 'AI & Image Processing',
    period: '2024 – 2026',
    summary:
      'Developed a deep learning model using Convolutional Neural Networks (CNN) and image processing techniques to detect and classify human facial emotions.',
    details:
      'Built an end-to-end computer vision workflow that preprocesses facial image frames, extracts spatial features through convolutional and pooling layers, and classifies expressions into distinct emotional categories.',
    technologies: ['Python', 'Convolutional Neural Networks', 'Image Processing', 'Computer Vision'],
    highlights: [
      'Designed image preprocessing steps for consistent face region normalization and contrast handling.',
      'Trained and evaluated CNN layers to identify key facial landmarks and expression patterns.',
      'Applied structured problem-solving to tune classification accuracy across emotional states.',
    ],
  },
  {
    id: 'rfid-attendance',
    title: 'RFID-Based Automated Attendance System',
    category: 'systems',
    categoryLabel: 'Hardware & Automation',
    period: '2026',
    summary:
      'Designed an automated attendance tracking workflow utilizing RFID identification to streamline student check-ins and eliminate manual register errors.',
    details:
      'Combined hardware tag scanning with structured database logging to record attendance timestamps reliably, reducing administrative overhead and enabling quick lookup of attendance records.',
    technologies: ['RFID Technology', 'Embedded Logic', 'SQL Database Basics', 'System Design'],
    highlights: [
      'Structured unique RFID tag mapping to individual student profiles for instant verification.',
      'Integrated SQL database fundamentals to store and query timestamped attendance entries.',
      'Improved reliability and speed of daily roll-call operations over manual paper logs.',
    ],
  },
];

export const TECHNICAL_SKILLS = [
  {
    name: 'Programming (C / Python / Java)',
    detail: 'Structured programming, object-oriented logic, and problem solving',
  },
  {
    name: 'Basic Data Structures & Algorithms',
    detail: 'Arrays, linked lists, trees, sorting, searching, and algorithmic thinking',
  },
  {
    name: 'Web Development Basics (HTML, CSS)',
    detail: 'Semantic markup, responsive layouts, and clean interface styling',
  },
  {
    name: 'Database Basics (SQL)',
    detail: 'Relational schemas, structured queries, filtering, and record management',
  },
  {
    name: 'Problem Solving',
    detail: 'Breaking down technical challenges into systematic, testable steps',
  },
  {
    name: 'MS Office / Google Workspace',
    detail: 'Documentation, spreadsheets, presentations, and team collaboration',
  },
];

export const SOFT_SKILLS = [
  'Communication Skills',
  'Problem-Solving Ability',
  'Teamwork & Collaboration',
  'Time Management',
  'Adaptability',
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'English',
    proficiency: 'Fluent · Professional Working Proficiency',
    level: 4,
    barColor: 'bg-indigo-600',
  },
  {
    name: 'Tamil',
    proficiency: 'Native Proficiency',
    level: 4,
    barColor: 'bg-teal-600',
  },
  {
    name: 'Kannada',
    proficiency: 'Intermediate Proficiency',
    level: 3,
    barColor: 'bg-amber-500',
  },
  {
    name: 'Hindi',
    proficiency: 'Intermediate Proficiency',
    level: 3,
    barColor: 'bg-rose-500',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering in Computer Science & Engineering',
  institution: 'East Point College of Engineering and Technology',
  location: 'Bangalore',
  period: '2024 – 2028',
  description:
    'Pursuing a Bachelor’s degree in Computer Science and Engineering at East Point College of Engineering and Technology, Bangalore. Focused on developing technical knowledge in computing, programming, and problem-solving while enhancing leadership and collaboration skills.',
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-dsa',
    title: 'Data Structures and Algorithms Design',
    issuer: 'NPTEL',
    focus: 'Algorithmic complexity, core structures, and systematic problem design',
    accent: 'indigo',
  },
  {
    id: 'mastering-dsa',
    title: 'Mastering Data Structures and Algorithms',
    issuer: 'Verified Course',
    focus: 'Applied recursion, trees, graphs, and traversal techniques',
    accent: 'teal',
  },
  {
    id: 'comp-arch',
    title: 'Computer Architecture and Organization',
    issuer: 'Verified Course',
    focus: 'Processor design, memory hierarchy, and instruction execution',
    accent: 'amber',
  },
  {
    id: 'operating-system',
    title: 'Operating System',
    issuer: 'Verified Course',
    focus: 'Process scheduling, memory management, and concurrency basics',
    accent: 'rose',
  },
  {
    id: 'tableau',
    title: 'SkillUp in Tableau',
    issuer: 'SkillUp',
    focus: 'Data visualization, interactive dashboards, and visual storytelling',
    accent: 'sky',
  },
  {
    id: 'fundamentals-c',
    title: 'Fundamentals of the C Language',
    issuer: 'Verified Course',
    focus: 'Pointers, structured programming, memory fundamentals, and control flow',
    accent: 'emerald',
  },
];

export const INTERESTS = [
  {
    title: 'Volunteering & Community Activities',
    description:
      'Participating in social initiatives, community outreach, and collaborative teamwork activities.',
  },
  {
    title: 'Traveling & Exploring New Places',
    description:
      'Exploring new environments, cultures, and perspectives outside the classroom.',
  },
];

export const DECLARATION = {
  text: 'I declare that the details mentioned above are true and correct to the best of my knowledge.',
  place: 'Bangalore',
  signatory: 'Mridula P',
};

export interface BiodataOptionalFields {
  dateOfBirth: string;
  parentName: string;
  nationality: string;
  gender: string;
  maritalStatus: string;
}

