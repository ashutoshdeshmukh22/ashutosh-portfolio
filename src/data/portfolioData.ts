// ==================== PORTFOLIO DATA CONFIGURATION ====================
// Update this file to customize all portfolio content in one place

// ==================== PERSONAL INFORMATION ====================
export const personalInfo = {
  name: 'Ashutosh Deshmukh',
  initials: 'AD',
  title: 'Software Engineer | Backend Developer',
  tagline: 'Backend-focused engineer building scalable systems',
  description: `Backend software engineer with hands-on experience in building scalable APIs,
  real-time systems, and authentication platforms using Node.js and NestJS.
  Focused on clean architecture, performance, and reliable system design.`,
  email: 'ashutoshdeshmukhh@gmail.com',
  // phone: '+91 98765 43210',
  location: 'Pune, Maharashtra, India',
  social: {
    github: 'https://github.com/ashutoshdeshmukh22',
    linkedin: 'https://www.linkedin.com/in/ashutoshdeshmukh22',
    twitter: 'https://twitter.com/ashutoshd22',
  }
}

// ==================== HERO SECTION ====================
export const heroData = {
  stats: {
    experience: '5+',
    experienceLabel: 'Years Experience',
    projects: '50+',
    projectsLabel: 'Projects Completed',
    technologies: '15+',
    technologiesLabel: 'Technologies'
  },
  floatingCards: [
    { icon: '⚡', text: 'Fast Performance' },
    { icon: '🚀', text: 'Scalable Solutions' },
    { icon: '🔒', text: 'Secure Systems' }
  ]
}

// ==================== ABOUT SECTION ====================
export const aboutData = {
  title: 'About Me',
  subtitle: 'Backend-focused software engineer building scalable and reliable systems',
  paragraphs: [
    `I'm a Software Engineer specializing in backend development with hands-on experience 
    building scalable APIs, real-time systems, and authentication platforms using Node.js 
    and NestJS.`,

    `My work spans proximity-based social applications, custom Single Sign-On systems, 
    and internal resource management tools. I focus on clean architecture, efficient data 
    access patterns, and reliable system design rather than quick hacks.`,

    `I regularly work with MongoDB aggregation pipelines, PostgreSQL, GraphQL, and 
    event-driven communication using MQTT. I value code readability, clear API contracts, 
    and long-term maintainability in production systems.`
  ],
  highlights: [
    {
      icon: '⚙️',
      title: 'Backend Engineering',
      description: 'Designing scalable APIs, data models, and real-time systems'
    },
    {
      icon: '🔐',
      title: 'System Design',
      description: 'Authentication, authorization, and secure service integrations'
    },
    {
      icon: '📈',
      title: 'Performance & Scale',
      description: 'Optimizing queries, aggregation pipelines, and API response times'
    }
  ],
  codeSnippet: {
    name: 'Ashutosh',
    role: 'Software Engineer',
    focus: 'Backend Systems',
    stack: 'Node.js | NestJS'
  }
};


// ==================== EXPERIENCE SECTION ====================
export const experienceData = {
  title: 'Work Experience',
  subtitle: 'My professional journey and key accomplishments',
  experiences: [
    {
      id: 1,
      company: 'Paiteq Private Limited',
      position: 'Software Engineer',
      period: 'Aug 2024 - Present',
      location: 'Bengaluru, India',
      description:
        'Backend development for a proximity-based social media platform, focusing on scalable APIs, real-time communication, and performance-critical data processing.',
      achievements: [
        'Developed core backend features for NYBURS including groups, timeline posts, and a proximity-based trending algorithm.',
        'Designed and implemented GraphQL queries and mutations to optimize data fetching and updates across major app workflows.',
        'Built complex MongoDB aggregation pipelines to support scalable and high-performance data processing.',
        'Implemented real-time one-to-one and group chat functionality using MQTT for efficient, low-latency communication.'
      ],
      technologies: ['Node.js', 'NestJS', 'GraphQL', 'MongoDB', 'MQTT']
    },
    {
      id: 2,
      company: 'Solute Labs',
      position: 'Software Engineer',
      period: 'Jan 2023 - Aug 2024',
      location: 'Ahmedabad, India',
      description:
        'Worked on backend systems for authentication and internal resource management platforms, focusing on secure APIs, integrations, and scalable system design.',
      achievements: [
        'Developed a custom Single Sign-On (SSO) system for NDTV using Node.js, NestJS, and PostgreSQL without third-party identity providers.',
        'Implemented authentication and authorization flows enabling seamless access across multiple applications.',
        'Integrated AWS SES and SNS for email and SMS notifications related to user account management.',
        'Built an admin panel using AdminJS to manage SSO credentials such as client IDs and secrets.',
        'Contributed to the Kyros resource management system by developing backend features for resource booking, time tracking, and scheduling.',
        'Integrated AWS S3 and Postmark services and collaborated closely with frontend teams to ensure clean API contracts.',
        'Followed best practices for scalable REST APIs, participated in code reviews, and contributed to system reliability improvements.'
      ],
      technologies: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'REST APIs',
        'AWS (SES, SNS, S3)',
        'AdminJS',
        'Postmark'
      ]
    }
  ]
}

// ==================== PROJECTS SECTION ====================
export const projectsData = {
  title: 'Projects',
  subtitle: 'Production systems I contributed to as a backend engineer',
  projects: [
    {
      id: 1,
      title: 'NYBURS – Proximity-Based Social Media Platform',
      description:
        'Backend development for a social media application focused on proximity-based interactions, real-time messaging, and scalable data processing.',
      image: '📍',
      technologies: ['Node.js', 'NestJS', 'GraphQL', 'MongoDB', 'MQTT'],
      highlights: [
        'Developed backend features for groups, timeline posts, and trending logic based on proximity.',
        'Designed and implemented GraphQL queries and mutations for core application workflows.',
        'Built real-time one-to-one and group chat using MQTT for scalable messaging.',
        'Optimized MongoDB aggregation pipelines for performance and scalability.'
      ],
      github: undefined,
      demo: 'https://www.nyburs.com'
    },
    {
      id: 2,
      title: 'NDTV SSO – Custom Single Sign-On System',
      description:
        'A custom-built Single Sign-On (SSO) platform enabling authentication and authorization across multiple applications without third-party identity providers.',
      image: '🔐',
      technologies: [
        'Node.js',
        'NestJS',
        'PostgreSQL',
        'AWS SES',
        'AWS SNS',
        'AdminJS'
      ],
      highlights: [
        'Implemented authentication and authorization flows supporting multiple client applications.',
        'Designed secure APIs for managing client credentials such as client IDs and secrets.',
        'Integrated AWS SES and SNS for email and SMS-based user notifications.',
        'Built an admin panel using AdminJS for access and credential management.'
      ],
      github: undefined,
      demo: 'https://sso.ndtvprofit.com'
    },
    {
      id: 3,
      title: 'Kyros – Resource Management System',
      description:
        'Backend system for managing resource booking, scheduling, and time tracking within an organization.',
      image: '🗓️',
      technologies: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'REST APIs',
        'AWS S3',
        'Postmark'
      ],
      highlights: [
        'Developed backend APIs for resource booking calendars and time tracking features.',
        'Ensured accurate scheduling and data consistency across core workflows.',
        'Integrated AWS S3 for storage and Postmark for transactional email communication.',
        'Collaborated closely with frontend teams to define and maintain clean API contracts.'
      ],
      github: undefined,
      demo: undefined
    },
    {
      id: 4,
      title: 'PeerHub – Student Community Platform',
      description:
        'Backend development for a student-focused community platform featuring discussions, clubs, events, and verified access for college students.',
      image: '🎓',
      technologies: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'MongoDB',
        'GraphQL APIs'
      ],
      highlights: [
        'Developed core backend features including posts, threaded comments, and timeline feeds similar to discussion forums.',
        'Implemented one-to-one and group chat functionality to support real-time student interactions.',
        'Built a clubs system allowing interest-based communities with dedicated posts and discussions.',
        'Designed and implemented authentication using email and mobile number with student verification via document submission.',
        'Developed backend support for college events including event creation, ticket generation, and access control.',
        'Built admin-facing APIs to manage users, clubs, events, and verification workflows.'
      ],
      github: undefined,
      demo: undefined
    },
    {
      id: 5,
      title: 'Kohinoor Bistro – Online Food Ordering Platform',
      description:
        'Backend development for a restaurant ordering platform enabling customers to place pickup orders with flexible payment options.',
      image: '🍽️',
      technologies: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'REST APIs'
      ],
      highlights: [
        'Implemented backend APIs for menu management, order creation, and order status tracking.',
        'Designed order workflows allowing users to select food items, manage quantities, and place pickup orders.',
        'Supported both online payment and pay-at-pickup options within the order lifecycle.',
        'Built admin-side functionality for managing orders and updating order statuses.',
        'Ensured data consistency and validation across pricing, quantities, and order totals.',
        'Handled edge cases such as item availability, order modifications, and cancellation flows.',
        'Designed clear order state transitions to avoid invalid or inconsistent order states.'
      ],
      github: undefined,
      demo: undefined
    },
    {
      id: 6,
      title: 'The Printers Mysore - SSO',
      description:
        'Single Sign-On (SSO) system built using a self-hosted SuperTokens setup to provide authentication and session management across multiple applications.',
      image: '🔑',
      technologies: [
        'Node.js',
        'TypeScript',
        'NestJS',
        'PostgreSQL',
        'SuperTokens (Self-hosted)',
        'REST APIs'
      ],
      highlights: [
        'Integrated self-hosted SuperTokens to manage authentication, sessions, and token lifecycle.',
        'Configured and integrated the SuperTokens SDK with NestJS to fully utilize session management and authentication features.',
        'Implemented email and password-based authentication flows with secure session handling.',
        'Built backend APIs to integrate SuperTokens with existing applications and services.',
        'Configured and managed SuperTokens in a self-hosted environment to retain full control over auth data.',
        'Worked on aligning SuperTokens-based auth flows with application-specific authorization requirements.'
      ],
      github: undefined,
      demo: 'https://web.tpml.in'
    }
  ]
};

// ==================== SKILLS SECTION ====================
export const skillsData = {
  title: 'Skills & Technologies',
  subtitle: 'Technologies and tools I work with on a daily basis',
  categories: [
    {
      id: 1,
      title: 'Backend & Runtime',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 95 },
        { name: 'Express.js', level: 90 },
        { name: 'NestJS', level: 90 },
        { name: 'GraphQL', level: 90 },
        { name: 'REST APIs', level: 90 }
      ]
    },
    {
      id: 2,
      title: 'Databases',
      icon: '🗄️',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'Meilisearch', level: 70 },
        { name: 'Typesense', level: 70 }
      ]
    },
    {
      id: 3,
      title: 'Cloud & DevOps',
      icon: '☁️',
      skills: [
        { name: 'AWS', level: 85 },
        { name: 'Docker', level: 90 },
        { name: 'Kubernetes', level: 75 },
        { name: 'CI/CD', level: 85 },
        { name: 'Nginx', level: 80 }
      ]
    },
    {
      id: 4,
      title: 'Message Queues',
      icon: '📨',
      skills: [
        { name: 'RabbitMQ', level: 85 },
        { name: 'Apache Kafka', level: 75 },
        { name: 'Socket.io', level: 90 },
        { name: 'WebSockets', level: 85 }
      ]
    },
    {
      id: 5,
      title: 'Tools & Others',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'Jest/Mocha', level: 85 },
        { name: 'Postman', level: 90 },
        { name: 'Microservices', level: 85 },
        { name: 'TypeScript', level: 90 }
      ]
    },
    {
      id: 6,
      title: 'Frontend (Bonus)',
      icon: '🎨',
      skills: [
        { name: 'React', level: 75 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML/CSS', level: 85 },
        { name: 'Tailwind CSS', level: 80 }
      ]
    }
  ],
  quickFacts: [
    '3+ years of professional backend development experience',
    'Backend-focused engineer specializing in Node.js & NestJS',
    'Experience building scalable REST and GraphQL APIs',
    'Worked on real-time messaging systems using MQTT',
    'Strong focus on performance, maintainability, and clean architecture'
  ]
}

// ==================== CONTACT SECTION ====================
export const contactData = {
  title: 'Get In Touch',
  subtitle: 'Let\'s discuss your next project or opportunity',
  contactInfo: [
    {
      id: 1,
      icon: '📧',
      title: 'Email',
      value: 'ashutosh.deshmukh@example.com',
      link: 'mailto:ashutosh.deshmukh@example.com'
    },
    // {
    //   id: 2,
    //   icon: '📱',
    //   title: 'Phone',
    //   value: '+91 98765 43210',
    //   link: 'tel:+919876543210'
    // },
    {
      id: 3,
      icon: '📍',
      title: 'Location',
      value: 'Pune, Maharashtra, India',
      link: '#'
    }
  ],
  socialLinks: [
    {
      id: 1,
      name: 'GitHub',
      link: 'https://github.com/ashutoshdeshmukh22'
    },
    {
      id: 2,
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/ashutoshdeshmukh22'
    },
    {
      id: 3,
      name: 'Twitter',
      link: 'https://twitter.com/ashutoshd22'
    },
  ]
}
// ==================== NAVIGATION ====================
export const navigationData = {
  logo: personalInfo.initials,
  menuItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]
}

// ==================== FOOTER ====================
export const footerData = {
  copyrightText: `© ${new Date().getFullYear()} ${personalInfo.name}. All rights reserved.`
}
