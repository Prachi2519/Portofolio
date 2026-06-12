import Resume from '../assets/Prachi_Gupta_Resume.pdf'
import leetcodeIcon from '../assets/leetcode-icon.svg'
import gfgIcon from '../assets/gfg-icon.svg'

export const profile = {
  name: 'Prachi Gupta',
  role: 'Software Developer',
  location: 'Bhopal, India',
  email: 'prachi639220@gmail.com',
  resume: Resume,
  headline:
    'Computer Science undergrad building REST APIs, authentication flows, database-backed services, and React interfaces for practical product workflows.',
  summary:
    'I am a B.Tech CSE student at VIT Bhopal building practical full-stack projects with Node.js, Express.js, REST APIs, JWT auth, PostgreSQL, MongoDB, Prisma, and React.',
  about:
    'I focus on turning product requirements into endpoints, schemas, state flows, and clean UI integration. My projects show how I think about API contracts, data modeling, authentication, and connecting services to usable screens.',
  focusAreas: ['REST API design', 'JWT authentication', 'SQL/NoSQL modeling', 'React integration'],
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
    metric: 'CGPA: 8.45',
    focus: 'Coursework and projects across DBMS, OOP, DSA, SQL, API design, and full-stack implementation.',
  },
  skillGroups: [
    {
      title: 'Backend',
      description: 'REST endpoints, middleware, JWT auth, validation, and service logic.',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth'],
    },
    {
      title: 'Data',
      description: 'SQL and NoSQL modeling for users, schedules, histories, and app states.',
      skills: ['MongoDB', 'PostgreSQL', 'SQL', 'Prisma'],
    },
    {
      title: 'Frontend',
      description: 'React and TypeScript screens connected to APIs, forms, state, and async flows.',
      skills: ['React.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
    },
    {
      title: 'Core CS',
      description: 'DSA, OOP, DBMS, Git, and debugging fundamentals.',
      skills: ['DSA', 'OOP', 'DBMS', 'Git'],
    },
  ],
  projects: [
    {
      title: 'CodeHorse',
      eyebrow: 'Full-stack AI review workflow',
      href: 'https://github.com/Prachi2519/CodeHorse',
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Gemini AI'],
      bullets: [
        'Implemented GitHub OAuth for protected repository access and authenticated review actions.',
        'Connected PR events to webhook-driven background jobs that run Gemini-based review checks.',
        'Stored review history in PostgreSQL and surfaced it through secure dashboard states.',
      ],
    },
    {
      title: 'Social Operations Scheduler',
      eyebrow: 'Protected scheduling API',
      href: 'https://github.com/Prachi2519/social-scheduler',
      stack: ['React.js', 'TypeScript', 'Express.js', 'MongoDB'],
      bullets: [
        'Designed JWT-protected REST endpoints for composing, scheduling, editing, and tracking posts.',
        'Modeled users, platforms, media URLs, scheduled timestamps, and status states in MongoDB.',
        'Integrated the Express API with a React/TypeScript interface for the scheduling workflow.',
      ],
    },
    {
      title: 'PDF Chatbot',
      eyebrow: 'Document retrieval system',
      href: 'https://github.com/Prachi2519/PDF_Chat_Bot',
      stack: ['Streamlit', 'Gemini API', 'ChromaDB'],
      bullets: [
        'Built a PDF ingestion flow that parses uploads, chunks content, and prepares text for retrieval.',
        'Stored document chunks in ChromaDB to support semantic search across uploaded files.',
        'Passed retrieved context into Gemini responses for a structured document Q&A workflow.',
      ],
    },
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
    statusLine: 'Bhopal, India / Software developer roles',
    primaryCta: 'View projects',
    secondaryCta: 'Download resume',
  },
  about: {
    eyebrow: 'Profile',
    heading: 'Clear APIs, practical data models, and interfaces that work.',
  },
  projects: {
    eyebrow: 'Selected work',
    heading: 'Project work with clear API and data decisions.',
    subtitle:
      'A focused set of builds covering authentication, database models, background jobs, semantic retrieval, and dashboard integration.',
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Open to software developer and full-stack roles.',
    subtitle:
      'Reach out for roles where API design, databases, authentication, and clean full-stack execution matter.',
  },
  footer: {
    tagline: 'Software developer portfolio focused on APIs, data models, and practical full-stack builds.',
  },
}
