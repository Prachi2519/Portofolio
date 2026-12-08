import Resume from '../assets/RESUME_PORTFOLIO.pdf'
import leetcodeIcon from '../assets/leetcode-icon.svg'
import gfgIcon from '../assets/gfg-icon.svg'

export const profile = {
  name: 'Prachi Gupta',
  role: 'Full-Stack & AI Developer',
  location: 'Bhopal, India',
  email: 'prachi639220@gmail.com',
  phone: '+91 91290 84624',
  resume: Resume,
  headline:
    'Computer Science undergraduate building scalable full-stack and AI-powered applications with REST APIs, authentication, databases, LLMs, RAG, and vector search.',
  summary:
    'I am a B.Tech CSE student at VIT Bhopal building practical full-stack and AI-powered products with Node.js, Express.js, React, MongoDB, PostgreSQL, LLM integrations, and retrieval-augmented generation.',
  about:
    'I focus on turning product requirements into reliable APIs, data models, authentication flows, and usable interfaces. I also build intelligent features with prompt engineering, embeddings, semantic search, and vector databases to make products more capable and user-centric.',
  focusAreas: ['Full-stack product builds', 'AI & GenAI workflows', 'REST API design', 'RAG and semantic search'],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Prachi2519',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/prachi-gupta-34184b2a2/',
      kind: 'linkedin',
    },
  ],
  codingProfiles: [
    {
      label: 'LeetCode',
      handleLabel: 'LeetCode',
      href: 'https://leetcode.com/u/Prachi2527/',
      icon: leetcodeIcon,
      note: 'DSA practice across core problem-solving patterns.',
    },
    {
      label: 'GeeksforGeeks',
      handleLabel: 'GFG',
      href: 'https://www.geeksforgeeks.org/profile/prachi6gpgm?tab=activity',
      icon: gfgIcon,
      note: 'CS fundamentals, DSA practice, and interview prep.',
    },
  ],
  education: {
    school: 'VIT Bhopal University',
    degree: 'B.Tech in Computer Science',
    duration: '2023 - 2027',
    metric: 'CGPA: 8.50/10',
    focus: 'Coursework and projects across DBMS, OOP, DSA, SQL, operating systems, API design, and AI-powered full-stack implementation.',
    schooling: [
      {
        level: 'Class XII',
        school: "St. Peter's School",
        score: '85.20%',
      },
      {
        level: 'Class X',
        school: "St. Peter's School",
        score: '80.16%',
      },
    ],
  },
  skillGroups: [
    {
      title: 'Languages',
      description: 'Programming foundations for product development, data work, and problem solving.',
      skills: ['SQL', 'Python', 'C++', 'JavaScript'],
    },
    {
      title: 'Frontend',
      description: 'Responsive interfaces and reusable components connected to real product workflows.',
      skills: ['HTML', 'CSS', 'React.js'],
    },
    {
      title: 'Backend',
      description: 'Scalable services, REST APIs, integrations, authentication, and protected routes.',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'OAuth'],
    },
    {
      title: 'AI / GenAI',
      description: 'Intelligent product features powered by LLMs, retrieval, and carefully designed prompts.',
      skills: ['LLM Integration', 'RAG', 'Prompt Engineering', 'Embeddings'],
    },
    {
      title: 'Data & Core CS',
      description: 'Data modeling, software engineering fundamentals, and developer workflows.',
      skills: ['RDBMS', 'MongoDB', 'DSA', 'OOP', 'DBMS', 'Git'],
    },
  ],
  projects: [
    {
      title: 'CodeHorse',
      eyebrow: 'AI-powered GitHub code review platform',
      href: 'https://github.com/Prachi2519/CodeHorse',
      stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Inngest', 'Gemini AI', 'GitHub APIs'],
      bullets: [
        'Built and deployed a full-stack AI platform that connects GitHub repositories and generates pull request reviews through a responsive SaaS dashboard.',
        'Implemented GitHub OAuth with Better Auth, protected routes, REST APIs, and webhooks for repository and pull-request data.',
        'Orchestrated asynchronous review jobs with Inngest and designed Prisma/PostgreSQL workflows for sync, history, and diagnostics.',
      ],
    },
    {
      title: 'Social Operations Scheduler',
      eyebrow: 'Full-stack content management platform',
      href: 'https://github.com/Prachi2519/social-scheduler',
      stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Hugging Face'],
      bullets: [
        'Built a full-stack content-scheduling application with a React/TypeScript interface, Express REST APIs, MongoDB models, and JWT authentication.',
        'Developed a platform-aware composer with media uploads, character counts, scheduling controls, validation, and dynamic previews.',
        'Implemented content, post, platform, scheduling, and status-management flows with Hugging Face image generation APIs.',
      ],
    },
    {
      title: 'PDF Chatbot',
      eyebrow: 'AI-powered document Q&A',
      href: 'https://github.com/Prachi2519/PDF_Chat_Bot',
      stack: ['Streamlit', 'Gemini 2.0 Flash', 'ChromaDB', 'Embeddings', 'Semantic Search'],
      bullets: [
        'Built a document question-answering application that processes uploaded PDFs, chunks content, and generates embeddings for retrieval.',
        'Stored vectors in ChromaDB to support semantic search across uploaded documents.',
        'Integrated Gemini 2.0 Flash with Streamlit and cached embeddings for faster document processing and retrieval.',
      ],
    },
  ],
  experience: {
    title: 'Frontend Developer, E-Cell Core Team',
    organization: 'VIT Bhopal University',
    duration: 'Oct 2023 - Apr 2026',
    location: 'Bhopal, India',
    bullets: [
      'Developed reusable React components and integrated REST APIs for responsive desktop and mobile interfaces.',
      'Collaborated through Git-based workflows and modular React architecture to develop, maintain, and optimize frontend features.',
    ],
  },
  achievements: [
    'Solved 500+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.',
    'Finalist - BNY CodeDivas 2025, top 900 of 77,000 participants.',
    'Finalist - ServiceNow Code to Win 2025, top 2,200 of 75,000 participants.',
    'Top 10 - AI Finance Hackathon, IIT Kanpur.',
    'Completed the ServiceNow Virtual Internship covering workflow automation, Agentic AI, administration, and ATF.',
  ],
}

export const siteCopy = {
  nav: {
    home: 'Home',
    about: 'Profile',
    work: 'Projects',
    contact: 'Contact',
    resume: 'Resume',
  },
  hero: {
    statusLine: 'Bhopal, India / Full-stack + AI developer',
    primaryCta: 'View projects',
    secondaryCta: 'Download resume',
  },
  about: {
    eyebrow: 'Profile',
    heading: 'Full-stack systems with intelligent features built in.',
  },
  projects: {
    eyebrow: 'Full-stack & AI work',
    heading: 'Full-stack builds powered by APIs, data, and intelligent features.',
    subtitle:
      'A focused set of products covering GitHub automation, authentication, database models, background jobs, semantic retrieval, and AI-powered application workflows.',
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Open to full-stack and AI engineering roles.',
    subtitle:
      'Reach out for roles where full-stack execution, API design, databases, authentication, and applied AI come together.',
  },
  footer: {
    tagline: 'Full-stack and AI developer portfolio focused on APIs, data models, and intelligent product workflows.',
  },
}
