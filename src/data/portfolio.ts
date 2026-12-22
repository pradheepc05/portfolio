import type { PortfolioContent } from "@/types";

/**
 * Single source of truth for every piece of portfolio content.
 *
 * Copy below was supplied by Pradheep C (updated portfolio content brief).
 * Keep it in sync with the sections; do not invent links, clients or metrics.
 */
export const portfolio: PortfolioContent = {
  name: "Pradheep C",
  displayName: "PRADHEEP C.",
  initials: "PC",
  title: "Software Engineer. AI Builder.",
  roleLead: "Software Engineer.",
  roleFocus: "AI Builder.",
  availability: "Open to Internships & Technical Collaboration",
  tagline:
    "I build intelligent software applications that combine Artificial Intelligence, modern web technologies, automation, and secure engineering to solve real-world problems.",
  taglineSecondary:
    "I am also passionate about exploring cybersecurity, computer networking, electronics, and mechanical design.",
  interests: [
    { label: "AI & Software", icon: "brain-circuit" },
    { label: "Cybersecurity", icon: "shield-check" },
    { label: "Networking", icon: "network" },
    { label: "Electronics", icon: "cpu" },
    { label: "Mechanical CAD", icon: "drafting-compass" },
  ],
  location: "Tamil Nadu, India",
  email: "pradheepc05@gmail.com",
  github: "https://github.com/pradheepc05",
  linkedin: "https://linkedin.com/in/pradheepc05",
  resumeUrl: "/resume.pdf",

  nav: [
    { label: "About", href: "#about" },
    { label: "What I Build", href: "#build" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Beyond Code", href: "#beyond" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    heading: "About Me",
    subheading: "Building Ideas Through Technology & Engineering.",
    subheadingAccent: "Technology & Engineering.",
    paragraphs: [
      "I'm Pradheep C, an Integrated M.Sc. Software Engineering student at Annamalai University with a strong interest in technology, innovation, and practical problem-solving.",
      "I enjoy transforming ideas into functional applications by combining Artificial Intelligence, full-stack development, modern software engineering practices, and automation.",
      "Beyond software development, I am interested in exploring cybersecurity, computer networking, electronics, and mechanical design using CAD technologies. I enjoy understanding how software, hardware, and engineering systems work together.",
      "I believe in continuous learning, experimenting with emerging technologies, and developing solutions that address real-world challenges.",
      "My ambition is to become a versatile software engineer who can contribute to building intelligent, scalable, secure, and impactful technology solutions.",
    ],
  },

  build: {
    heading: "What I Build",
    subheading: "Bridging the gap between intelligent models and practical software.",
    capabilities: [
      {
        id: "ai",
        title: "AI Applications",
        icon: "bot",
        items: [
          "LLM integrations",
          "AI-powered assistants",
          "Retrieval-Augmented Generation (RAG)",
          "Voice-enabled AI interfaces",
          "Intelligent application workflows",
        ],
      },
      {
        id: "fullstack",
        title: "Full-Stack Development",
        icon: "layers",
        items: [
          "Modern responsive web applications",
          "Frontend and backend development",
          "REST API integration",
          "Database-driven applications",
          "Scalable application architecture",
        ],
      },
      {
        id: "automation",
        title: "Automation & Intelligent Systems",
        icon: "workflow",
        items: [
          "AI-assisted automation",
          "Workflow automation",
          "System integrations",
          "Productivity tools",
          "Real-world problem-solving applications",
        ],
      },
      {
        id: "security",
        title: "Secure Software Engineering",
        icon: "shield-check",
        items: [
          "Authentication and authorization",
          "Secure API development",
          "Database security practices",
          "Application validation",
          "Security-aware development",
        ],
      },
    ],
  },

  projects: {
    heading: "Selected Projects",
    subheading: "Turning Ideas into Practical Software.",
    intro:
      "A collection of projects demonstrating my interests in Artificial Intelligence, full-stack development, automation, and practical software engineering.",
    featuredHeading: "Featured Projects",
    moreHeading: "More Projects",
    moreNote:
      "Additional applications demonstrating my programming, database, and software development experience.",
    items: [
      {
        id: "nila-ai",
        title: "NILA AI",
        featured: true,
        category: "Artificial Intelligence",
        tagline: "Personal AI Companion & Intelligent System Interface",
        description:
          "NILA AI is a personal AI companion designed to provide natural conversations, intelligent assistance, contextual memory, and multimodal interaction. It aims to connect AI capabilities with everyday digital workflows through controlled system integration.",
        features: [
          "Natural language conversations",
          "Voice-based interaction",
          "Contextual memory",
          "Retrieval-Augmented Generation (RAG)",
          "Multimodal AI interaction",
          "Permission-based system automation",
          "Intelligent assistant workflows",
        ],
        tech: ["LLMs", "Python", "RAG", "Voice AI", "AI Agents", "System Automation"],
        techLabel: "Technology Focus",
        status: "In Development",
        statusTone: "amber",
        image: "/images/projects/nila-ai.webp",
        imageAlt: "Generated placeholder cover artwork for NILA AI; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "blue",
        icon: "bot",
        monogram: "NA",
        links: [],
        linksNote: "Links not published yet.",
      },
      {
        id: "seafood-store",
        title: "7 Brothers Sea Foods",
        featured: true,
        category: "Full-Stack Development",
        tagline: "Full-Stack E-Commerce Platform",
        description:
          "A digital commerce platform designed for a seafood business, providing customers with an organized product-browsing and ordering experience while supporting business operations through an administrative interface.",
        features: [
          "Product catalogue and browsing",
          "Seafood product management",
          "Inventory management",
          "Online ordering workflow",
          "Administrative dashboard",
          "Responsive user interface",
        ],
        tech: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Cloudinary"],
        techLabel: "Technology Stack",
        status: "Project Development",
        statusTone: "amber",
        image: "/images/projects/seafood-store.webp",
        imageAlt:
          "Generated placeholder cover artwork for 7 Brothers Sea Foods; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "cyan",
        icon: "store",
        monogram: "7B",
        links: [],
        linksNote: "Links not published yet.",
      },
      {
        id: "ai-interview",
        title: "AI Interview Practice",
        featured: true,
        category: "Artificial Intelligence",
        tagline: "AI-Powered Interview Preparation Platform",
        description:
          "An AI-powered interview preparation application designed to help users practise technical interviews, explore relevant questions, evaluate their responses, and receive structured feedback.",
        features: [
          "AI-assisted interview practice",
          "Technical question generation",
          "Response evaluation",
          "Personalized feedback",
          "Domain-specific question support",
          "Interactive interview sessions",
        ],
        tech: ["Python", "LangChain", "OpenAI API", "React"],
        techLabel: "Technology Stack",
        status: "Project Development",
        statusTone: "amber",
        image: "/images/projects/ai-interview.webp",
        imageAlt:
          "Generated placeholder cover artwork for AI Interview Practice; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "violet",
        icon: "mic",
        monogram: "AI",
        links: [],
        linksNote: "Links not published yet.",
      },
      {
        id: "smartmart",
        title: "SmartMart",
        featured: false,
        tagline: "Supermarket Billing & Inventory Management System",
        description:
          "A software application designed to simplify supermarket operations through integrated product management, billing, and inventory tracking.",
        features: [
          "Product management",
          "Billing and invoice generation",
          "Inventory tracking",
          "Stock management",
          "Database-driven operations",
        ],
        tech: ["Python", "MySQL"],
        techLabel: "Technology Stack",
        // The brief marks this project's status as "Verify before publishing".
        status: "Pending verification",
        statusTone: "neutral",
        image: "/images/projects/smartmart.webp",
        imageAlt: "Generated placeholder cover artwork for SmartMart; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "blue",
        icon: "shopping-basket",
        monogram: "SM",
        links: [],
      },
      {
        id: "student-management",
        title: "Student Management System",
        featured: false,
        tagline: "Academic Information Management",
        description:
          "A database-driven application designed to organize student information and simplify academic record management.",
        features: [
          "Student record management",
          "Student information storage",
          "Database integration",
          "Record creation and updates",
        ],
        tech: ["Python", "MySQL"],
        techLabel: "Technology Stack",
        // The brief marks this project's status as "Verify before publishing".
        status: "Pending verification",
        statusTone: "neutral",
        image: "/images/projects/student-management.webp",
        imageAlt:
          "Generated placeholder cover artwork for the Student Management System; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "cyan",
        icon: "users",
        monogram: "ST",
        links: [],
      },
      {
        id: "library-management",
        title: "Library Management System",
        featured: false,
        tagline: "Library Operations Management",
        description:
          "A Java-based application designed to organize library records and simplify book and student information management.",
        features: [
          "Book record management",
          "Library database operations",
          "Student information management",
          "Organized record handling",
        ],
        tech: ["Java", "MySQL"],
        techLabel: "Technology Stack",
        // The brief marks this project's status as "Verify before publishing".
        status: "Pending verification",
        statusTone: "neutral",
        image: "/images/projects/library-management.webp",
        imageAlt:
          "Generated placeholder cover artwork for the Library Management System; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "violet",
        icon: "library",
        monogram: "LB",
        links: [],
      },
      {
        id: "smart-queue",
        title: "Smart Queue System",
        featured: false,
        category: "Intelligent Systems",
        tagline: "Intelligent Queue Management Concept",
        description:
          "A proposed queue management system focused on improving waiting-time visibility and organizing service queues in high-traffic environments.",
        features: [
          "Queue monitoring",
          "Waiting-time visibility",
          "Real-time update concept",
          "Queue management workflows",
          "Resource allocation concepts",
        ],
        tech: ["Python", "React", "WebSockets", "Redis"],
        techLabel: "Technology Focus",
        status: "Concept",
        statusTone: "blue",
        image: "/images/projects/smart-queue.webp",
        imageAlt:
          "Generated placeholder cover artwork for the Smart Queue System; a real screenshot has not been supplied.",
        imageIsPlaceholder: true,
        accent: "cyan",
        icon: "list-ordered",
        monogram: "SQ",
        links: [],
      },
    ],
  },

  skills: {
    heading: "Technical Arsenal",
    subheading: "Technologies and tools I use to build software.",
    groups: [
      {
        id: "languages",
        title: "Programming Languages",
        icon: "terminal",
        items: [
          { name: "Python", icon: "terminal" },
          { name: "Java", icon: "coffee" },
          { name: "JavaScript", icon: "braces" },
          { name: "TypeScript", icon: "file-code" },
          { name: "C", icon: "cpu" },
          { name: "C++", icon: "code" },
        ],
      },
      {
        id: "frontend",
        title: "Frontend Development",
        icon: "app-window",
        items: [
          { name: "HTML5", icon: "file-code" },
          { name: "CSS3", icon: "palette" },
          { name: "React", icon: "layers" },
          { name: "Tailwind CSS", icon: "wind" },
          { name: "Vite", icon: "zap" },
        ],
      },
      {
        id: "backend",
        title: "Backend Development",
        icon: "server",
        items: [
          { name: "Node.js", icon: "server" },
          { name: "Express.js", icon: "route" },
          { name: "Flask", icon: "flask" },
          { name: "REST APIs", icon: "network" },
        ],
      },
      {
        id: "databases",
        title: "Databases",
        icon: "database",
        items: [
          { name: "MySQL", icon: "database" },
          { name: "PostgreSQL", icon: "database" },
          { name: "SQLite", icon: "hard-drive" },
          { name: "MongoDB", icon: "leaf" },
        ],
      },
      {
        id: "tools",
        title: "Development Tools & Platforms",
        icon: "wrench",
        items: [
          { name: "Git", icon: "git-branch" },
          { name: "GitHub", icon: "github" },
          { name: "VS Code", icon: "app-window" },
          { name: "Docker", icon: "container" },
          { name: "Linux", icon: "terminal" },
        ],
      },
    ],
  },

  beyond: {
    heading: "Beyond Code",
    eyebrow: "Engineering & Technology Interests",
    intro:
      "Technology goes beyond code. I am interested in exploring how software, hardware, engineering, networking and digital security come together to solve real-world problems.",
    note: "Personal interests & areas of exploration",
    items: [
      {
        id: "cybersecurity",
        title: "Cybersecurity & Ethical Hacking",
        icon: "shield-check",
        accent: "cyan",
        items: [
          "Cybersecurity fundamentals",
          "Ethical hacking",
          "Network security",
          "Vulnerability assessment",
          "Digital privacy and protection",
        ],
      },
      {
        id: "networking",
        title: "Computer Networking",
        icon: "network",
        accent: "blue",
        items: [
          "Computer networks",
          "Network infrastructure",
          "Routing and switching",
          "TCP/IP protocols",
          "Network configuration and troubleshooting",
        ],
      },
      {
        id: "electronics",
        title: "Electronics & Embedded Systems",
        icon: "cpu",
        accent: "amber",
        items: [
          "Electronic circuits",
          "Microcontrollers",
          "Arduino and ESP32",
          "Sensors and automation",
          "PCB design and hardware systems",
        ],
      },
      {
        id: "mechanical",
        title: "Mechanical Design & CAD",
        icon: "drafting-compass",
        accent: "violet",
        items: [
          "AutoCAD",
          "2D technical drafting",
          "3D mechanical modelling",
          "Engineering drawings",
          "Mechanical design concepts",
        ],
      },
    ],
  },

  education: {
    degree: "Integrated M.Sc. Software Engineering",
    degreeFull: "Integrated Master of Science in Software Engineering",
    institution: "Annamalai University",
    location: "Tamil Nadu, India",
    period: "2022 – 2027",
    startYear: 2022,
    endYear: 2027,
    summary:
      "Developing a strong foundation in software engineering, programming, database management, computer science, and modern application development.",
    focus: [
      "Software Engineering",
      "Programming & Data Structures",
      "Database Management Systems",
      "Web Application Development",
      "Computer Science Fundamentals",
    ],
  },

  experience: {
    heading: "Professional Experience",
    items: [
      {
        role: "Loading & Unloading",
        company: "Jeevan Ready Mix Concrete",
        period: "June 2021 – May 2025",
        description: "Professional work experience involving loading and unloading operations.",
      },
      {
        role: "Packing Helper",
        company: "Salya Sea Foods",
        period: "June 2019 – May 2021",
        description: "Professional work experience involving packing and operational support.",
      },
    ],
  },

  exploring: {
    heading: "Currently Exploring",
    subheading: "Continuous Learning & Technical Development",
    items: [
      { title: "Generative AI & LLM Integration", icon: "sparkles" },
      { title: "Computer Vision", icon: "eye" },
      { title: "Software Architecture & System Design", icon: "boxes" },
      { title: "Computer Networking & Network Security", icon: "network" },
      { title: "AutoCAD & 3D Mechanical Design", icon: "drafting-compass" },
    ],
  },

  contact: {
    heading: "Contact",
    headline: "Let's Build Something Useful.",
    blurb: "Open to internships, collaborations and meaningful engineering opportunities.",
  },

  footer: {
    tagline: "Building software to solve real-world problems.",
    note: "Built with modern web technologies.",
  },

  seo: {
    title: "Pradheep C. — Software Engineer. AI Builder.",
    description:
      "Portfolio of Pradheep C — Software Engineer and AI Builder open to internships and technical collaboration. I build intelligent software applications combining AI, modern web technologies, automation, and secure engineering.",
    keywords: [
      "Pradheep C",
      "software engineer",
      "AI builder",
      "AI applications",
      "full-stack developer",
      "LLM integration",
      "RAG",
      "Nila AI",
      "7 Brothers Sea Foods",
      "Three.js portfolio",
    ],
    ogAlt: "Pradheep C. — Software Engineer. AI Builder. Open to Internships & Technical Collaboration.",
  },
};
