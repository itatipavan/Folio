export const PROFILE = {
  name: "Pavan Tati",
  shortName: "Pavan",
  role: "React Developer",
  company: "Druvo Pvt Ltd",
  location: "Hyderabad, Telangana",
  email: "tp.pavantati@gmail.com",
  phone: "+91 7013316511",
  phoneHref: "tel:+917013316511",
  github: "https://github.com/itatipavan",
  linkedin: "https://www.linkedin.com/in/pavantati/",
  portfolioUrl: "https://portfolio-pavantati.netlify.app",
  resumeUrl: "/Pavan_Tati_React_Developer_Resume.pdf",
  resumeFilename: "Pavan_Tati_React_Developer_Resume.pdf",
  experienceStart: "2024-03-01",
};

export const EXPERIENCE = [
  {
    id: "druvo-react-developer",
    company: "Druvo Pvt Ltd",
    location: "Hyderabad, Telangana",
    role: "React Developer",
    period: "Apr 2024 – Present",
    current: true,
    highlights: [
      {
        label: "Industrial Software Suite",
        detail:
          "Led frontend development of enterprise HRM, ERP, and CRM applications for Ayurvedic Healthcare, Retail Jewellery, and Construction clients using React and Redux.",
      },
      {
        label: "Billing & Auditing",
        detail:
          "Built dynamic billing and auditing modules handling complex calculations, tax logic, and real-time invoice generation.",
      },
      {
        label: "Data Visualisation",
        detail:
          "Developed reporting dashboards for jewellery clients visualising sales data, stock levels, and audit logs for faster inventory tracking and discrepancy checks.",
      },
      {
        label: "Security (RBAC)",
        detail:
          "Implemented role-based access control (Admin, Manager, Staff) across all applications to restrict data and actions by user level.",
      },
      {
        label: "API Integration",
        detail:
          "Integrated Django REST APIs backed by MySQL for high-volume transactional data with validation and error handling for reliable data sync.",
      },
    ],
  },
  {
    id: "druvo-react-intern",
    company: "Druvo Pvt Ltd",
    location: "Hyderabad, Telangana",
    role: "React Developer Intern",
    period: "Mar 2024 – Apr 2024",
    current: false,
    highlights: [
      {
        label: "Legacy Migration",
        detail:
          "Migrated legacy static pages to dynamic React components and resolved UI/UX issues; converted to a full-time role within one month.",
      },
    ],
  },
];

export const EDUCATION = [
  {
    id: "btech-ece",
    degree: "B.Tech, Electronics and Communication Engineering",
    institution: "Nalla Malla Reddy Engineering College",
    location: "Hyderabad, Telangana",
    period: "Graduated May 2024",
  },
];

export const PROJECTS = [
  {
    id: "industrial-erp-suite",
    title: "Industrial Software Suite (ERP/CRM/HRM)",
    category: "Enterprise SaaS",
    description:
      "Enterprise-grade HRM, ERP, and CRM applications for Ayurvedic Healthcare, Retail Jewellery, and Construction clients built with React and Redux.",
    highlights: [
      "Led frontend development across modular HRM, ERP, and CRM suites",
      "Implemented role-based access control (Admin, Manager, Staff) across applications",
      "Integrated Django REST APIs backed by MySQL with validation and error handling",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Redux", "Django REST", "MySQL", "RBAC"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    date: "2024 – Present",
    company: "Druvo Pvt Ltd",
    accessNote: "Private enterprise platform",
  },
  {
    id: "billing-auditing-system",
    title: "Billing & Auditing System",
    category: "Enterprise SaaS",
    description:
      "Dynamic billing and auditing modules handling complex calculations, tax logic, and real-time invoice generation for high-volume transactional workflows.",
    highlights: [
      "Real-time invoice calculation engine handling complex billing and tax logic",
      "High-volume transactional data sync backed by Django REST APIs and MySQL",
      "Protected billing actions by user level using RBAC (Admin, Manager, Staff)",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Redux", "Django REST", "MySQL", "RBAC"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    date: "2024 – Present",
    company: "Druvo Pvt Ltd",
    accessNote: "Private enterprise platform",
  },
  {
    id: "overseas-radius-portal",
    title: "Student Consultancy Migration Portal",
    category: "Client & Personal",
    description:
      'Complete portal for "Overseas Radius" managing student study-abroad applications, featuring multi-step application forms, a document uploader, and status-tracking dashboards.',
    highlights: [
      "Guided multi-step study-abroad application forms with client-side validation",
      "Document uploader streamlined for applicants and counsellors",
      "Status-tracking dashboards across every migration milestone",
    ],
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Tailwind CSS", "Form Validation", "State Management"],
    liveUrl: "https://overseasradius.netlify.app",
    githubUrl: null,
    featured: true,
    date: "2024",
    company: "Client Project",
  },
  {
    id: "jewellery-reporting-dashboard",
    title: "Reporting Dashboard for Jewellery Business",
    category: "Enterprise SaaS",
    description:
      "Reporting dashboards for retail jewellery clients visualising sales data, stock levels, and audit logs for faster inventory tracking and discrepancy checks.",
    highlights: [
      "Visualised sales data, live stock levels, and audit logs for jewellery clients",
      "Enabled faster inventory tracking and discrepancy checks for operations teams",
      "Connected cleanly to Django REST APIs with reliable error handling",
    ],
    image:
      "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Data Visualisation", "Django REST", "MySQL"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    date: "2024 – Present",
    company: "Druvo Pvt Ltd",
    accessNote: "Private enterprise platform",
  },
  {
    id: "service-visit-booking",
    title: "Service Visit Booking Application",
    category: "Client & Personal",
    description:
      "Responsive appointment scheduling tool for booking service visits, with form validation and state management for error-free bookings.",
    highlights: [
      "Responsive scheduling interface tailored for mobile and desktop booking",
      "Thorough form validation preventing incomplete or malformed submissions",
      "Clean state management ensuring error-free booking flows",
    ],
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Form Validation", "State Management", "Responsive Design"],
    liveUrl: "https://dev-vicreations.netlify.app",
    githubUrl: null,
    featured: false,
    date: "2024",
    company: "Personal Project",
  },
  {
    id: "developer-portfolio",
    title: "Personal Developer Portfolio",
    category: "Client & Personal",
    description:
      "Showcases technical skills and live project demos; scored 100/100 on Lighthouse performance. Built with React, Vite, Tailwind CSS, and EmailJS.",
    highlights: [
      "Scored 100/100 on Lighthouse performance",
      "Interactive project filtering, accessible detail modals, and floating scroll-to-top",
      "Integrated resume PDF preview/download and EmailJS contact form",
    ],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Vite", "Tailwind CSS", "EmailJS"],
    liveUrl: "https://portfolio-pavantati.netlify.app",
    githubUrl: "https://github.com/itatipavan/Folio",
    featured: false,
    date: "2024",
    company: "Personal Project",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    category: "Frontend",
    shortLabel: "Frontend",
    description:
      "Component architecture, predictable state management, and responsive UI craft.",
    skills: [
      { name: "React.js", level: 95, tier: "Core" },
      { name: "Redux", level: 90, tier: "Core" },
      { name: "JavaScript (ES6+)", level: 90, tier: "Core" },
      { name: "HTML5 & CSS3", level: 95, tier: "Core" },
      { name: "Tailwind CSS", level: 90, tier: "Proficient" },
      { name: "Bootstrap", level: 85, tier: "Proficient" },
    ],
  },
  {
    id: "backend",
    category: "Backend & Database",
    shortLabel: "Backend",
    description:
      "RESTful API integration backed by Python, Django, and relational databases.",
    skills: [
      { name: "Django REST Framework", level: 90, tier: "Core" },
      { name: "Python", level: 85, tier: "Proficient" },
      { name: "Django", level: 85, tier: "Proficient" },
      { name: "MySQL", level: 85, tier: "Proficient" },
    ],
  },
  {
    id: "concepts",
    category: "Concepts & Domain",
    shortLabel: "Concepts",
    description:
      "Applied engineering patterns across industrial B2B SaaS workflows and security.",
    skills: [
      { name: "RESTful API Integration", level: 90, tier: "Core" },
      { name: "Role-Based Access Control (RBAC)", level: 90, tier: "Core" },
      { name: "Billing & Tax Logic", level: 90, tier: "Core" },
      { name: "State Management", level: 90, tier: "Core" },
      { name: "Report Generation", level: 85, tier: "Proficient" },
      { name: "Form Validation & Responsive Design", level: 90, tier: "Proficient" },
    ],
  },
  {
    id: "tools",
    category: "Tools & Workflow",
    shortLabel: "Tools",
    description:
      "Day-to-day tooling for version control, API verification, and collaboration.",
    skills: [
      { name: "Git & GitHub", level: 90, tier: "Core" },
      { name: "Postman", level: 85, tier: "Proficient" },
    ],
  },
];

export const TOTAL_SKILLS_COUNT = SKILL_CATEGORIES.reduce(
  (sum, group) => sum + group.skills.length,
  0,
);
