/**
 * Centralized Portfolio Data Configuration
 * Update your personal info, social links, project details, and skills here.
 */

export const personalInfo = {
  name: "MIKIYAS SEBSIBE TAYE",
  shortName: "MIKIYAS SEBSIBE",
  initials: "MS",
  title: "FULL-STACK WEB DEVELOPER",
  tagline: "Building practical web experiences with modern technologies.",
  summary: "Full Stack Developer specializing in building scalable web applications, AI-integrated systems, and Retrieval-Augmented Generation (RAG) solutions using React, Node.js, Laravel, supabase, and modern AI technologies.",
  location: "Addis Ababa, Ethiopia",
  phone: "0947092246",
  email: "mikiiyassebsibe@gmail.com",
  
  // NOTE: Replace placeholders below with your exact URLs when ready
  socialLinks: {
    github: "https://github.com/mikiyassebsibe", // Replace with your actual GitHub URL
    linkedin: "https://linkedin.com/in/mikiyas-sebsibe", // Replace with your actual LinkedIn URL
    tiktok: "https://www.tiktok.com/@abika2121",
    email: "mailto:mikiiyassebsibe@gmail.com",
    phone: "tel:0947092246"
  }
};

export const aboutData = {
  heading: "About Me",
  subtitle: "01 — ABOUT",
  bio: [
    "I am a Full Stack Developer specializing in building scalable, user friendly web applications and AI-integrated systems. My technical expertise includes Next.js, Node.js, Laravel, Supabase, and modern AI technologies, with a particular interest in Retrieval-Augmented Generation (RAG) and intelligent web solutions.",
    "I have practical experience developing real-world applications, including an AI-powered Ethiopian Tourist Destination Assistant, an AI-powered CV Builder and Interview Preparation Platform, and client-focused web solutions. I enjoy transforming complex problems into functional, efficient, and user-friendly digital products through independent development and team collaboration.",
    "I hold a BSc in Information Technology from Jimma University with a CGPA of 3.78/4.00. I am passionate about continuous learning, innovative problem-solving, and leveraging emerging technologies to build impactful software solutions."
  ],
  statsCards: [
    {
      label: "Degree",
      value: "BSc in Information Technology",
      subtext: "Jimma University"
    },
    {
      label: "Academic Performance",
      value: "3.78 / 4.00 CGPA",
      subtext: "Graduation: 2026"
    },
    {
      label: "Primary Focus",
      value: "Full-Stack & AI Systems",
      subtext: "Next.js, Node.js, Laravel, Supabase, RAG"
    },
    {
      label: "Professional Cert",
      value: "CCNA Certified",
      subtext: "Cisco Networking"
    }
  ]
};

export const skillsData = [
  {
    id: "nextjs-react",
    name: "Next.js & React",
    category: "Frontend Framework",
    description: "Building scalable, user-friendly, and responsive web interfaces with modern component architecture.",
    iconName: "Code2"
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend Environment",
    description: "Developing scalable backend services, REST APIs, and server-side applications.",
    iconName: "Server"
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Full-Stack Framework",
    description: "Building structured full-stack web applications, database models, and backend systems.",
    iconName: "Layers"
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Backend & Database",
    description: "Managing PostgreSQL databases, authentication, and real-time cloud backend services.",
    iconName: "Database"
  },
  {
    id: "ai-rag",
    name: "AI & RAG Systems",
    category: "AI Integration",
    description: "Building AI-integrated applications and Retrieval-Augmented Generation (RAG) solutions.",
    iconName: "Sparkles"
  },
  {
    id: "git",
    name: "Git",
    category: "Version Control",
    description: "Version control, code branching, repository management, and collaborative development.",
    iconName: "GitBranch"
  }
];

export const experienceData = [
  {
    id: "ju-ict-intern",
    title: "IT Intern",
    organization: "Jimma University ICT Development Office",
    location: "Jimma, Ethiopia",
    period: "Summer 2025",
    type: "Internship",
    description: "Contributed to both front-end and back-end development of a centralized Lab Reservation System for Jimma University.",
    highlights: [
      "Helped create a university-wide laboratory management solution.",
      "Enabled teachers and department heads to reserve laboratories online.",
      "Helped replace the traditional manual, paper-based reservation process.",
      "Contributed to a more efficient, automated, and time-saving reservation workflow."
    ],
    technologies: ["Laravel", "React", "MySQL", "Git"]
  }
];

export const projectsData = [
  {
    id: "ethiopia-tourism-assistant",
    title: "Ethiopian Tourist Destination Assistant",
    subtitle: "RAG-Powered AI Tourism & Knowledge Platform",
    category: "Full-Stack AI & RAG Project",
    typeBadge: "AI & RAG Platform",
    featured: true,
    emphasis: "Featured",
    image: "/images/projects/ethiopia-tourism.svg",
    shortDescription: "A full-stack AI-powered tourism platform built with Retrieval-Augmented Generation (RAG) to help users explore Ethiopia's historical sites, national parks, cultural attractions, and travel destinations.",
    longDescription: "A full-stack AI-powered tourism platform built with Retrieval-Augmented Generation (RAG) to help users explore Ethiopia's historical sites, national parks, cultural attractions, and travel destinations. It delivers answers grounded in an administrator-managed tourism knowledge base, with semantic search, source citations, conversational history, document management, and role-based access control.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase (PostgreSQL)",
      "Google Gemini API",
      "Render"
    ],
    keyFeatures: [
      "Retrieval-Augmented Generation (RAG) grounded in an admin-managed knowledge base",
      "Semantic search with verifiable source citations",
      "Persistent conversational history and document management",
      "Role-based access control for administrators and travelers"
    ],
    contribution: "Designed and developed the full-stack Next.js, Express.js, Supabase, and Gemini RAG architecture end-to-end.",
    demoUrl: "https://ethiopia-tourism-frontend.onrender.com",
    githubUrl: null
  },
  {
    id: "ai-cv-interview-prep",
    title: "AI-Powered CV Builder & Interview Preparation Platform",
    subtitle: "ATS CV Generation, Skill Gap Analysis & Voice Mock Interviews",
    category: "Full-Stack AI Career Platform",
    typeBadge: "AI Career Platform",
    featured: true,
    emphasis: "Featured",
    image: "/images/projects/ai-interview-prep.svg",
    shortDescription: "A full-stack AI-powered career development platform that helps candidates create ATS-friendly CVs, identify job-specific skill gaps, and prepare for technical and behavioral interviews.",
    longDescription: "A full-stack AI-powered career development platform that helps candidates create ATS-friendly CVs, identify job-specific skill gaps, and prepare for technical and behavioral interviews. It features AI-enhanced CV generation, multiple templates, PDF and Word exports, voice-enabled mock interviews, personalized feedback, candidate memory, and tailored 7-day preparation plans.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase (PostgreSQL)",
      "Google Gemini API",
      "Render"
    ],
    keyFeatures: [
      "AI-enhanced ATS-friendly CV builder with multiple templates, PDF & Word exports",
      "Job-specific skill gap analysis and tailored 7-day preparation plans",
      "Voice-enabled technical and behavioral mock interviews",
      "Personalized AI feedback with persistent candidate memory"
    ],
    contribution: "Architected and built the full-stack career platform, voice interview flows, document export pipelines, and Gemini AI integrations.",
    demoUrl: "https://ai-interview-prep-frontend-36a9.onrender.com",
    githubUrl: null
  }
];

export const educationData = {
  degree: "Bachelor of Science in Information Technology",
  institution: "Jimma University",
  location: "Jimma, Ethiopia",
  graduationYear: "2026",
  cgpa: "3.78 / 4.00",
  cgpaHighlight: "3.78",
  certifications: [
    {
      title: "Cisco Certified Network Associate (CCNA)",
      issuer: "Cisco",
      badgeText: "Professional Networking Certification",
      description: "Core networking concepts, IP connectivity, network security fundamentals, and automation."
    },
    {
      title: "CCTV Camera Installation and Configuration",
      issuer: "I Shield Security Solutions & Hikvision",
      badgeText: "Security Systems Certification",
      description: "Practical training in CCTV surveillance camera installation, system setup, and configuration."
    }
  ]
};

export const creativeExperienceData = {
  sectionTag: "05 — CREATIVE & TECHNOLOGY",
  title: "Beyond Development",
  role: "Content Creator (Animation)",
  platform: "TikTok (@abika2121)",
  status: "Ongoing",
  audienceMetric: "50,000+ Followers",
  description: "Beyond core software engineering, I create AI-assisted animation content on TikTok, building an audience of over 50,000 followers.",
  highlights: [
    "Self-driven learning and early adoption of emerging AI creation tools",
    "Creative problem solving and storytelling using digital media",
    "Consistent content scheduling and community engagement",
    "Practical understanding of visual communication and user engagement"
  ]
};

export const servicesData = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive, accessible, and user-friendly web interfaces using Next.js, React, TypeScript, and Tailwind CSS."
  },
  {
    number: "02",
    title: "Backend & Database Systems",
    description: "Developing scalable RESTful APIs, role-based access control, and PostgreSQL databases with Node.js, Express.js, Laravel, and Supabase."
  },
  {
    number: "03",
    title: "Full-Stack Web Applications",
    description: "Architecting complete, production-ready web platforms from interactive client interfaces to secure backend services and document exports."
  },
  {
    number: "04",
    title: "AI & RAG Solutions",
    description: "Building AI-integrated applications and Retrieval-Augmented Generation (RAG) systems with semantic search, source citations, and the Google Gemini API."
  }
];
