// ─────────────────────────────────────────────────────────────
// HOW TO ADD YOUR RESUME:
//  1. Upload your PDF to Google Drive
//  2. Right-click the file → Share → Change to "Anyone with the link"
//  3. Click "Copy link" — paste it below (any Google Drive format works,
//     the app auto-converts it to a direct download URL)
//
//  Example:  https://drive.google.com/file/d/1aBcDeFgH.../view?usp=sharing
// ─────────────────────────────────────────────────────────────
export const RESUME_URL = 'https://drive.google.com/file/d/1BuWJMD-X1sURKHNMYDBC82Hjov39WYDq/view?usp=sharing'; // ← paste your Google Drive link here

// ─────────────────────────────────────────────────────────────
// HOW TO SET UP THE CONTACT FORM (free, no backend needed):
//  1. Go to https://web3forms.com
//  2. Enter your email: mohsin.hasan.cs@gmail.com → Get Access Key
//  3. Check your inbox, copy the access key
//  4. Replace 'YOUR_KEY_HERE' below with that key
//  5. Done — form submissions land directly in your Gmail inbox
// ─────────────────────────────────────────────────────────────
export const WEB3FORMS_KEY = 'f6df00a3-c081-4040-9b02-c2127914b4fa'; // ← paste your Web3Forms key

export const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];

export const NAV_ITEMS = [
  { id: 'home',       label: 'Home',       icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
  { id: 'about',      label: 'About',      icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
  { id: 'skills',     label: 'Skills',     icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  { id: 'experience', label: 'Experience', icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' },
  { id: 'projects',   label: 'Projects',   icon: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z' },
  { id: 'education',  label: 'Education',  icon: 'M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5' },
  { id: 'contact',    label: 'Contact',    icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6' },
];

export const PERSONAL = {
  name: 'Mohsin Hasan',
  initials: 'MH',
  title: 'Senior Angular Developer',
  subtitle: 'I build enterprise frontends that scale.',
  currentCompany: 'Publicis Sapient',
  location: 'Delhi NCR, India',
  openTo: 'Open to senior Angular roles',
  email: 'mohsin.hasan.cs@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohsinhasan05',
};

export const STATS = [
  { value: '10+', label: 'Years experience' },
  { value: '3',   label: 'Global clients'   },
  { value: '2',   label: 'MFE migrations'   },
  { value: '4',   label: 'Devs mentored'    },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a Senior Angular Developer with over 10 years of experience building frontend applications for enterprise clients. Currently working as a Senior Experience Engineer at Publicis Sapient, Gurugram, where I lead frontend architecture and delivery for large-scale platforms.",
  "I've built and shipped Microfrontend applications for UPS — one of the world's largest logistics companies — and worked on the UI team for Google's Blogger.com at GlobalLogic. My work spans healthcare logistics, global shipping workflows, and consumer-facing web products.",
  "I care about building frontends that teams can actually maintain. Modular architecture, clean component boundaries, and deliberate technical decisions are what I bring to every project — along with a genuine interest in growing the engineers around me.",
];

export const SKILLS = [
  {
    category: 'Core framework',
    color: 'blue',
    items: ['Angular (2–20)', 'TypeScript', 'RxJS', 'JavaScript (ES6+)'],
  },
  {
    category: 'Architecture',
    color: 'purple',
    items: ['Microfrontend (MFE)', 'Module Federation', 'Webpack 5', 'Standalone Components', 'Lazy Loading'],
  },
  {
    category: 'State management',
    color: 'teal',
    items: ['NgRx', 'Signals', 'BehaviorSubject', 'Services & DI'],
  },
  {
    category: 'UI & styling',
    color: 'neutral',
    items: ['Angular Material', 'Bootstrap', 'HTML5', 'CSS3 / SASS', 'Responsive Design'],
  },
  {
    category: 'Testing & quality',
    color: 'neutral',
    items: ['Jasmine', 'Karma', 'Unit Testing', 'Component Testing'],
  },
  {
    category: 'Tools & workflow',
    color: 'amber',
    items: ['Git / GitHub', 'Bitbucket', 'JIRA', 'GitHub Copilot', 'Agile / Scrum', 'Docker ✦', 'Kubernetes ✦'],
  },
  {
    category: 'Leadership & practices',
    color: 'green',
    items: ['Performance Optimization', 'Code Review', 'Technical Leadership', 'Module Ownership', 'Mentoring'],
  },
];
// ✦ = basics / actively learning

export const EXPERIENCE = [
  {
    company: 'Publicis Sapient',
    badge: null,
    role: 'Senior Experience Engineer',
    period: 'May 2021 – Present',
    location: 'Gurugram, India',
    accentColor: 'blue',
    highlights: [
      'Leading Angular frontend architecture on enterprise UPS platforms',
      'Architected Microfrontend solutions using Webpack 5 Module Federation',
      'Mentored junior and mid-level developers; led architecture and design sessions',
      'Leveraged AI tools (GitHub Copilot) to accelerate delivery and improve code quality',
    ],
  },
  {
    company: 'GlobalLogic',
    badge: 'Google ODC',
    role: 'Senior Software Engineer',
    period: 'Dec 2018 – May 2021',
    location: 'Gurugram, India',
    accentColor: 'teal',
    highlights: [
      "Worked on Google's Blogger.com in the frontend UI team",
      'Designed and customized interface components and user flows',
      'Implemented the new user onboarding flow for the platform',
    ],
  },
  {
    company: 'Daffodil Software',
    badge: null,
    role: 'Software Engineer',
    period: 'Jan 2016 – Nov 2018',
    location: 'Gurugram, India',
    accentColor: 'purple',
    highlights: [
      'Built frontend applications using Angular and AngularJS across multiple client projects',
      'Developed B2B and enterprise productivity applications for clients in agriculture and document management domains',
      'Collaborated on UI design, component development, and client delivery across Agile teams',
      'Worked across diverse stacks including Angular, AngularJS, SharePoint Online, and Node.js',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Jamia Millia Islamia',
    location: 'New Delhi',
    degree: 'Master of Computer Applications (MCA)',
    field: 'Computer Science',
    period: '2013 – 2016',
    grade: 'CGPA: 8.13 / 10',
  },
  {
    institution: 'Aligarh Muslim University',
    location: 'Aligarh, U.P.',
    degree: 'B.Sc. (Hons) in Computer Application',
    field: 'Computer Application',
    period: '2010 – 2013',
    grade: '67.6%',
  },
];

export const PROJECTS = [
  {
    id: 'blogger',
    name: 'Blogger.com',
    clientLabel: 'Google',
    clientColor: 'green',
    company: 'Google',
    domain: 'Blog publishing platform',
    description: "Worked in the UI team on Google's Blogger platform. Designed and customized interface components, and implemented the new user onboarding flow for the platform.",
    stack: [
      { label: 'Angular',          color: 'blue'    },
      { label: 'TypeScript',       color: 'blue'    },
      { label: 'Angular Material', color: 'neutral' },
      { label: 'CSS / SASS',       color: 'neutral' },
      { label: 'Unit Testing',     color: 'neutral' },
    ],
    featured: true,
  },
  {
    id: 'poltraf',
    name: 'UPS Poltraf',
    clientLabel: 'UPS',
    clientColor: 'amber',
    company: 'UPS',
    domain: 'Healthcare logistics',
    description: 'Led the migration of a legacy PHP healthcare logistics platform to Angular 20 with Microfrontend architecture. Rebuilt order management, customer management, user roles & permissions, and reporting modules from the ground up.',
    stack: [
      { label: 'Angular 20',     color: 'blue'    },
      { label: 'MFE',            color: 'purple'  },
      { label: 'Webpack 5',      color: 'purple'  },
      { label: 'Lazy Loading',   color: 'blue'    },
      { label: 'GitHub Copilot', color: 'amber'   },
    ],
    featured: false,
  },
  {
    id: 'aio',
    name: 'UPS AIO',
    clientLabel: 'UPS',
    clientColor: 'amber',
    company: 'UPS',
    domain: 'All-In-One Shipping · US Domestic',
    description: 'Architected a unified Microfrontend shipping platform integrating shipment creation, template management, and marketplace in a single application. Led the multi-step shipment workflow design end-to-end.',
    stack: [
      { label: 'Angular',       color: 'blue'   },
      { label: 'MFE',           color: 'purple' },
      { label: 'TypeScript',    color: 'blue'   },
      { label: 'Multi-step UX', color: 'teal'   },
    ],
    featured: false,
  },
  {
    id: 'fws',
    name: 'UPS FWS',
    clientLabel: 'UPS',
    clientColor: 'amber',
    company: 'UPS',
    domain: 'Foundational Shipping · Global',
    description: 'Global domestic and international shipping platform. Led a full UI restructuring — step-by-step guided shipment workflow from origin and destination through to payment confirmation, used across multiple countries.',
    stack: [
      { label: 'Angular',           color: 'blue'    },
      { label: 'TypeScript',        color: 'blue'    },
      { label: 'HTML5 / CSS',       color: 'neutral' },
      { label: 'Multi-screen flow', color: 'teal'    },
    ],
    featured: false,
  },
  {
    id: 'symphony',
    name: 'UPS Symphony',
    clientLabel: 'UPS',
    clientColor: 'amber',
    company: 'UPS',
    domain: 'Supply Chain · Global',
    description: 'Enterprise supply chain visibility platform that provides a single source of truth across transportation, warehouse management, and international trade compliance. Developed scalable UI features for complex enterprise workflows, built flexible and configurable components that adapt to diverse business requirements, and contributed to performance improvements and a maintainable, modular frontend architecture.',
    stack: [
      { label: 'Angular',           color: 'blue'    },
      { label: 'TypeScript',        color: 'blue'    },
      { label: 'MFE',               color: 'purple' },
      { label: 'HTML5 / CSS',       color: 'neutral' },
      { label: 'Angular Material',  color: 'teal'    },
    ],
    featured: false,
  },
  {
    id: 'agrowave',
    name: 'Agrowave',
    clientLabel: 'Agrowave',
    clientColor: 'teal',
    company: 'Daffodil',
    domain: 'B2B agri-commerce platform',
    description: 'B2B platform connecting restaurants, canteens, and catering businesses with farmers. Customers order fresh produce via a web interface; farmers manage listings via their portal. An admin panel oversees customers, farmers, and transactions across both sides of the marketplace.',
    stack: [
      { label: 'Angular',  color: 'blue'    },
      { label: 'Node.js',  color: 'neutral' },
      { label: 'RxJS',     color: 'blue'    },
    ],
    featured: false,
  },
  {
    id: 'briva-outlook',
    name: 'Briva Outlook Add-in',
    clientLabel: 'Avento',
    clientColor: 'purple',
    company: 'Daffodil',
    domain: 'Microsoft Outlook productivity add-in',
    description: 'Outlook add-in allowing users to save emails and attachments directly to SharePoint. Compatible with Outlook Web Access, Outlook desktop client, and Outlook for Mac. Supports CRM integration and both SharePoint Online and On-Premise deployments.',
    stack: [
      { label: 'AngularJS',       color: 'blue'    },
      { label: 'SharePoint',      color: 'neutral' },
      { label: 'O365',            color: 'neutral' },
    ],
    featured: false,
  },
  {
    id: 'briva-hybrid',
    name: 'Briva Hybrid Add-in',
    clientLabel: 'Avento',
    clientColor: 'purple',
    company: 'Daffodil',
    domain: 'MS Office hybrid document management',
    description: 'Hybrid add-in for the Microsoft Office suite (Word, Excel, PowerPoint, Outlook). Enables saving documents and email attachments to SharePoint with configurable metadata, supporting both Online and On-Premise environments.',
    stack: [
      { label: 'AngularJS',  color: 'blue'    },
      { label: 'SharePoint', color: 'neutral' },
      { label: 'O365',       color: 'neutral' },
    ],
    featured: false,
  },
  {
    id: 'resume-portal',
    name: 'Resume Portal',
    clientLabel: 'Internal',
    clientColor: 'neutral',
    company: 'Daffodil',
    domain: 'Internal HR tool',
    description: 'Internal web application for centralized employee resume management. Employees can upload and maintain their latest CV; administrators can view, update, and download all resumes from a dedicated admin panel.',
    stack: [
      { label: 'Angular', color: 'blue'    },
      { label: 'Node.js', color: 'neutral' },
    ],
    featured: false,
  },
];

export const COMPANIES = ['All', 'UPS', 'Google', 'Daffodil'];
