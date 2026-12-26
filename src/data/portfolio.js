export const PROFILE = {
  name: "Pavan Tati",
  shortName: "Pavan",
  role: "React Developer",
  company: "Dhruva Software Solutions",
  location: "Hyderabad, India",
  email: "itatipavan@gmail.com",
  phone: "+91 7013316511",
  phoneHref: "tel:+917013316511",
  github: "https://github.com/itatipavan",
  linkedin: "https://www.linkedin.com/in/pavantati/",
  experienceStart: "2024-03-01",
};

export const PROJECTS = [
  {
    id: "industrial-erp-suite",
    title: "Industrial Software Suite (ERP/CRM/HRM)",
    category: "Enterprise SaaS",
    description:
      "Enterprise-grade applications for Ayurvedic Healthcare, Retail Jewellery, and Construction sectors. Features comprehensive modules for human resources, customer relations, and business operations management.",
    highlights: [
      "Modular React.js & Redux architecture serving multiple industry verticals",
      "Role-aware dashboards for HR, CRM, and day-to-day operational workflows",
      "Integrated tightly with Django RESTful APIs and MySQL reporting tables",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Redux", "Django", "MySQL", "RESTful APIs"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    date: "2024",
    company: "Dhruva Software Solutions",
    accessNote: "Private enterprise platform",
  },
  {
    id: "billing-auditing-system",
    title: "Billing & Auditing System",
    category: "Enterprise SaaS",
    description:
      "Engineered dynamic billing and auditing modules handling complex calculations, tax logic, and real-time invoice generation. Implemented for multiple industries with zero data loss in high-volume transactions.",
    highlights: [
      "Dynamic invoice line-item engine with accurate tax and discount computation",
      "High-volume transactional reliability with complete audit trail visibility",
      "Protected billing workflows using role-based access control (RBAC)",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Redux", "Django REST", "MySQL", "RBAC"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    date: "2024",
    company: "Dhruva Software Solutions",
    accessNote: "Private enterprise platform",
  },
  {
    id: "overseas-radius-portal",
    title: "Student Consultancy Migration Portal",
    category: "Client & Personal",
    description:
      'Complete migration portal for "Overseas Radius" managing study-abroad applications. Features multi-step application forms, document uploader, and comprehensive status tracking dashboards.',
    highlights: [
      "Guided multi-step intake forms with client-side validation",
      "Document upload experience streamlined for applicants and counselors",
      "Clear application status tracking across every migration milestone",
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
      "Comprehensive analytics dashboard visualizing sales data, inventory stock levels, and audit logs using React charting libraries. Delivers actionable insights for retail jewellery operations.",
    highlights: [
      "Interactive sales, inventory, and audit visualizations for store managers",
      "Structured Django REST API consumption for fast report filtering",
      "Clear tabular and chart views tailored to daily retail operations",
    ],
    image:
      "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=1000&h=660",
    tech: ["React.js", "Chart Libraries", "Data Visualization", "Django REST"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    date: "2024",
    company: "Dhruva Software Solutions",
    accessNote: "Private enterprise platform",
  },
  {
    id: "service-visit-booking",
    title: "Service Visit Booking Application",
    category: "Client & Personal",
    description:
      "Responsive appointment scheduling tool allowing users to book service visits seamlessly. Implemented comprehensive form validation and state management for error-free bookings.",
    highlights: [
      "Responsive scheduling interface optimized for mobile and desktop booking",
      "Thorough form validation preventing incomplete or malformed submissions",
      "Clean component-driven state management for reliable user flows",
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
    title: "Professional Developer Portfolio",
    category: "Client & Personal",
    description:
      "Modern, high-performance portfolio showcasing technical skills and live project demos. Built with Vite, React, Tailwind CSS, and EmailJS integration.",
    highlights: [
      "Responsive editorial layout pairing Playfair Display with Inter & JetBrains Mono",
      "Interactive project filtering, accessible detail modals, and copy-to-clipboard contact",
      "Optimized asset loading, scroll reveals, and reduced-motion accessibility",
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
    category: "Frontend Development",
    shortLabel: "Frontend",
    description: "Component architecture, state predictability, and accessible responsive UI.",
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
    description: "API design, relational data modeling, and seamless frontend-backend integration.",
    skills: [
      { name: "Django REST Framework", level: 90, tier: "Core" },
      { name: "RESTful APIs", level: 90, tier: "Core" },
      { name: "Python", level: 85, tier: "Proficient" },
      { name: "Django", level: 85, tier: "Proficient" },
      { name: "MySQL", level: 85, tier: "Proficient" },
    ],
  },
  {
    id: "domain",
    category: "Domain Expertise",
    shortLabel: "Domain",
    description: "Hands-on delivery across complex, multi-tenant industrial B2B workflows.",
    skills: [
      { name: "Industrial ERP / CRM", level: 90, tier: "Core" },
      { name: "Billing Systems", level: 90, tier: "Core" },
      { name: "Report Generation", level: 85, tier: "Proficient" },
      { name: "RBAC Security", level: 85, tier: "Proficient" },
    ],
  },
  {
    id: "tools",
    category: "Tools & Workflow",
    shortLabel: "Tools",
    description: "Day-to-day engineering tooling for reliable debugging, testing, and deployment.",
    skills: [
      { name: "VS Code", level: 95, tier: "Core" },
      { name: "Git & GitHub", level: 90, tier: "Core" },
      { name: "Postman", level: 85, tier: "Proficient" },
      { name: "Netlify", level: 80, tier: "Familiar" },
    ],
  },
];

export const TOTAL_SKILLS_COUNT = SKILL_CATEGORIES.reduce(
  (sum, group) => sum + group.skills.length,
  0,
);
