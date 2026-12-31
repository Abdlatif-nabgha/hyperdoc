/* ==========================================================================
   HYPERDOC CONTENT — CV-sourced facts shown inside each branch panel.
   Edit these values if your CV changes. Personal links, videos, cover letter
   and the job announcement live in js/config.js.
   ========================================================================== */
window.HYPERDOC_CONTENT = {
  /* ------------------------------------------------------------------ About */
  about: {
    paragraphs: [
      'I am Abd Latif NABGHA, a final-year Software Engineering and Distributed Computer Systems student at ENSET Mohammedia, and a Java backend developer with a strong interest in AI integration.',
      'I build reliable backend services with Java, Spring Boot and PostgreSQL, connect AI models to applications and data through Spring AI and Model Context Protocol (MCP) servers, and deliver full-stack products with Angular, Docker and Kubernetes. I am looking for a PFE 2027 internship where I can apply these skills to AI for enterprise business processes.'
    ],
    interests: [
      {
        title: 'Java Backend Development',
        description: 'Reliable services and REST APIs with Java, Spring Boot, Spring Data and Spring Security.',
        icon: 'server',
        accent: '#5b9cff',
        rgb: '91,156,255'
      },
      {
        title: 'AI Integration',
        description: 'Connecting AI models to business tools and data with Spring AI and Model Context Protocol (MCP) servers.',
        icon: 'sparkles',
        accent: '#e879f9',
        rgb: '232,121,249'
      },
      {
        title: 'Angular & Full-Stack',
        description: 'Building complete products with Angular on the front end and Spring Boot on the back end.',
        icon: 'monitor',
        accent: '#fb7185',
        rgb: '251,113,133'
      },
      {
        title: 'Microservices & Hexagonal Architecture',
        description: 'Clear service boundaries, DDD, event-driven communication with Kafka and resilient service-to-service calls.',
        icon: 'boxes',
        accent: '#a78bfa',
        rgb: '167,139,250'
      },
      {
        title: 'PostgreSQL & REST APIs',
        description: 'Well-modelled data, versioned migrations with Flyway and documented, testable APIs.',
        icon: 'database',
        accent: '#2dd4bf',
        rgb: '45,212,191'
      },
      {
        title: 'Software Quality',
        description: 'Automated tests with JUnit 5 and Mockito, static analysis with SonarQube and maintainable, clean code.',
        icon: 'badge-check',
        accent: '#34d399',
        rgb: '52,211,153'
      }
    ],
    objective:
      'Currently seeking a PFE 2027 internship (stage PFE) where I can apply sound development practices, software quality and modern architectures such as microservices, hexagonal architecture and DDD — and contribute to AI assistants that support enterprise business processes.'
  },

  /* -------------------------------------------------------------- Education */
  education: [
    {
      school: 'ENSET Mohammedia',
      location: 'Mohammedia, Morocco',
      period: '2024 – 2027',
      degree: 'Engineering Degree in Software Engineering and Distributed Computer Systems',
      status: 'Final-year student',
      current: true
    },
    {
      school: 'Faculty of Sciences and Techniques (FSTM)',
      location: 'Mohammedia, Morocco',
      period: '2022 – 2024',
      degree: 'DEUST in Mathematics, Computer Science and Physics',
      status: 'Completed',
      current: false
    }
  ],

  /* ----------------------------------------------------------------- Skills */
  skillsIntro:
    'My technical toolbox, grouped by area — no arbitrary ratings, just the tools I work with. The areas most relevant to IA-28 are Java and Spring Boot, Spring AI and MCP, Angular, microservices with Hexagonal Architecture, PostgreSQL and REST APIs, and testing.',

  skills: [
    {
      title: 'Backend',
      icon: 'server',
      accent: '#5b9cff',
      rgb: '91,156,255',
      items: ['Java', 'Spring Boot', 'Spring Data', 'Spring Cloud', 'Spring Security', 'Spring AOT', 'Node.js']
    },
    {
      title: 'AI Integration',
      icon: 'sparkles',
      accent: '#e879f9',
      rgb: '232,121,249',
      items: ['Spring AI', 'Model Context Protocol (MCP)']
    },
    {
      title: 'Architecture',
      icon: 'layers',
      accent: '#a78bfa',
      rgb: '167,139,250',
      items: ['Microservices', 'Hexagonal Architecture', 'Saga Pattern', 'Event-Driven Architecture']
    },
    {
      title: 'Messaging & APIs',
      icon: 'plug',
      accent: '#38bdf8',
      rgb: '56,189,248',
      items: ['Apache Kafka', 'REST', 'OpenFeign', 'OpenAPI', 'Swagger']
    },
    {
      title: 'Frontend',
      icon: 'monitor',
      accent: '#fb7185',
      rgb: '251,113,133',
      items: ['Angular', 'React.js', 'Next.js']
    },
    {
      title: 'Databases',
      icon: 'database',
      accent: '#2dd4bf',
      rgb: '45,212,191',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Flyway', 'Caffeine', 'Redis']
    },
    {
      title: 'Testing & Quality',
      icon: 'flask',
      accent: '#f472b6',
      rgb: '244,114,182',
      items: ['JUnit 5', 'Mockito', 'Testcontainers', 'SonarQube']
    },
    {
      title: 'Security',
      icon: 'shield',
      accent: '#34d399',
      rgb: '52,211,153',
      items: ['Keycloak', 'OAuth 2.0', 'OpenID Connect', 'JWT', 'RBAC', 'ABAC']
    },
    {
      title: 'DevOps & Cloud',
      icon: 'cloud',
      accent: '#fb923c',
      rgb: '251,146,60',
      items: ['Maven', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'GitLab', 'Terraform', 'AWS', 'Linux', 'Nginx']
    },
    {
      title: 'Programming Languages',
      icon: 'terminal',
      accent: '#facc15',
      rgb: '250,204,21',
      items: ['Java', 'JavaScript', 'TypeScript', 'Python']
    }
  ],

  /* ------------------------------------------------------------- Experience */
  experienceIntro:
    'Two software engineering internships in Casablanca — backend and application development, API integration, automation, databases and deployment.',

  experience: [
    {
      company: 'SILIAD',
      role: 'Software Engineering Intern',
      period: 'July – August 2026',
      location: 'Casablanca',
      summary: 'Developed modules for CarSys, a multi-tenant B2B SaaS car rental management platform already in production — backend and application features, database-backed logic and automation.',
      focus: ['Backend & application development', 'API integration', 'Automation', 'PostgreSQL'],
      bullets: [
        'Developed new modules for CarSys, a multi-tenant B2B SaaS car rental management platform already in production.',
        'Maintained existing features.',
        'Implemented feature flags for modular activation.',
        'Implemented dynamic pricing.',
        'Developed PDF contract generation with QR codes.',
        'Implemented CRON automation for recurring billing, reminders and subscription suspensions.'
      ],
      tech: ['NestJS', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'JWT', 'MinIO']
    },
    {
      company: 'Tasmim Web',
      role: 'Software Engineering Intern',
      period: 'July – September 2025',
      location: 'Casablanca',
      summary: 'Developed a hotel management application with booking and room availability features, and set up its deployment pipeline with Docker and Kubernetes.',
      focus: ['Application development', 'API integration', 'Deployment', 'Code quality'],
      bullets: [
        'Developed a hotel management application.',
        'Implemented booking and room availability functionality.',
        'Set up deployment using Docker and Kubernetes.',
        'Integrated SonarQube.'
      ],
      tech: ['React', 'Redux Toolkit', 'Node.js', 'Express.js', 'Docker', 'Kubernetes', 'SonarQube']
    }
  ],

  /* ---------------------------------------------------------------- Projects */
  projects: [
    {
      id: 'banking',
      name: 'Distributed Digital Banking Platform & AI Assistant',
      kicker: 'Main featured project · Spring AI & MCP',
      tagline: 'Seven Spring Boot microservices with an AI assistant built on Spring AI and MCP servers, communicating through Apache Kafka.',
      icon: 'landmark',
      accent: '#5b9cff',
      rgb: '91,156,255',
      bullets: [
        'Designed seven Spring Boot microservices: Customer, Account, Transaction, Notification, AI Chatbot, API Gateway, Config and Discovery.',
        'Developed an AI assistant with Spring AI and MCP servers.',
        'Applied Hexagonal Architecture and DDD.',
        'Used PostgreSQL with separate databases per service and Flyway migrations.',
        'Secured the platform using Keycloak, OAuth2, OIDC and JWT.',
        'Implemented event-driven communication using Apache Kafka (KRaft).',
        'Implemented the Saga Pattern with compensating transactions.',
        'Implemented an @Idempotent AOP annotation using SHA-256 hashing.',
        'Integrated Resilience4j circuit breakers with OpenFeign.',
        'Used Virtual Threads, Caffeine caching and GraalVM Native Image.',
        'Tested using JUnit 5 and Mockito.',
        'Deployed using Docker and Kubernetes on AWS.'
      ],
      stack: ['Java 25', 'Spring Boot 4', 'Spring Cloud', 'PostgreSQL', 'Kafka', 'Spring AI', 'MCP', 'Keycloak', 'Docker', 'Kubernetes', 'AWS'],
      relevance: 'Why it matters for an enterprise AI assistant: the assistant is not a standalone demo — it lives inside a secure, seven-service Spring Boot platform with its own PostgreSQL data, REST APIs, Kafka events, Keycloak security and MCP tools. That is the kind of structured integration an assistant needs when it has to work with real business applications and data.'
    },
    {
      id: 'book',
      name: 'Book Social Network',
      kicker: 'Angular · Java full-stack',
      tagline: 'A full-stack Java, Spring Boot and Angular book lending platform built with DDD, Hexagonal Architecture and infrastructure as code.',
      icon: 'book-open',
      accent: '#fb7185',
      rgb: '251,113,133',
      bullets: [
        'Developed a full-stack book lending platform with Java, Spring Boot and Angular.',
        'Applied Domain-Driven Design and Hexagonal Architecture.',
        'Implemented domain-based bounded contexts.',
        'Developed JWT authentication with RBAC/ABAC.',
        'Implemented book borrowing and return workflows.',
        'Provisioned AWS infrastructure using Terraform.',
        'Set up CI/CD pipelines with GitHub Actions.',
        'Deployed Docker images to Kubernetes.'
      ],
      stack: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Angular', 'PostgreSQL', 'Flyway', 'Docker', 'Kubernetes', 'Terraform', 'AWS'],
      relevance: 'Why it matters for IA-28: Book Social Network demonstrates my Angular development alongside a Java and Spring Boot backend with JWT security, PostgreSQL, Terraform, AWS and a Docker/Kubernetes CI/CD pipeline — the full-stack context in which an Angular interface for an AI assistant would operate.'
    }
  ],

  /* --------------------------------------------------------------- Languages */
  languages: [
    { name: 'Arabic', nativeName: 'العربية', level: 'Native', code: 'AR', rtl: true, accent: '#34d399', rgb: '52,211,153' },
    { name: 'French', nativeName: 'Français', level: 'Fluent', code: 'FR', rtl: false, accent: '#5b9cff', rgb: '91,156,255' },
    { name: 'English', nativeName: 'English', level: 'Fluent', code: 'EN', rtl: false, accent: '#fb923c', rgb: '251,146,60' }
  ],

  /* ------------------------------------------------------------ Career Goals */
  careerGoals: {
    objective:
      'My goal is to complete a PFE 2027 internship in an environment that combines Java backend engineering with applied AI, builds software to high quality standards and relies on modern architectures such as microservices, hexagonal architecture and DDD.',
    interests: [
      {
        title: 'Java Backend Engineering',
        description: 'Reliable services and REST APIs with Java, Spring Boot and PostgreSQL.',
        icon: 'server',
        accent: '#5b9cff',
        rgb: '91,156,255'
      },
      {
        title: 'AI Applied to Business Processes',
        description: 'Assistants that help teams with operational processes, built on reliable APIs, clean data access and clear security.',
        icon: 'sparkles',
        accent: '#e879f9',
        rgb: '232,121,249'
      },
      {
        title: 'Spring AI & MCP Integration',
        description: 'Connecting AI models to tools and data through Spring AI and Model Context Protocol servers.',
        icon: 'plug',
        accent: '#38bdf8',
        rgb: '56,189,248'
      },
      {
        title: 'Microservices & Hexagonal Architecture',
        description: 'Event-driven microservices, clear boundaries, DDD and resilient service-to-service communication.',
        icon: 'boxes',
        accent: '#a78bfa',
        rgb: '167,139,250'
      },
      {
        title: 'Angular & Full-Stack Delivery',
        description: 'Complete products with Angular on the front end and Java or Node.js services on the back end.',
        icon: 'monitor',
        accent: '#fb7185',
        rgb: '251,113,133'
      },
      {
        title: 'Software Quality & DevOps',
        description: 'Automated tests with JUnit 5 and Mockito, SonarQube analysis, Docker, Kubernetes and CI/CD pipelines.',
        icon: 'badge-check',
        accent: '#34d399',
        rgb: '52,211,153'
      }
    ],
    targetNote:
      "I am especially interested in Sofrecom Maroc's PFE 2027 subject IA-28, « Assistant IA pour les Achats et les Astreintes », because it combines Java, Spring AI and Angular to build an AI assistant for real enterprise processes. I see it as the right place to contribute my backend and AI integration skills while learning the business from the inside."
  },

  /* -------------------------------------------------------------- Target Job */
  targetJob: {
    company: 'Sofrecom Maroc',
    parent: 'Orange Group',
    program: 'Stage PFE 2027',
    code: 'IA-28',
    position: 'Assistant IA pour les Achats et les Astreintes',
    positionTranslation: 'AI Assistant for Purchasing and On-Call Duty',
    summary: 'Official subject of the Sofrecom Maroc Stage PFE 2027 program: an AI assistant for purchasing (Achats) and on-call duty management (Astreintes).',
    employment: 'Stage PFE 2027',
    profile: 'Software Engineering Student | Java Backend Developer | AI Integration Enthusiast',

    details: [
      { label: 'Company', value: 'Sofrecom Maroc (Orange Group)', icon: 'building' },
      { label: 'Program', value: 'Stage PFE 2027', icon: 'graduation-cap' },
      { label: 'Subject code', value: 'IA-28', icon: 'file-text' },
      { label: 'Official subject title', value: 'Assistant IA pour les Achats et les Astreintes', icon: 'sparkles' },
      { label: 'Location', value: 'Casablanca, Morocco', icon: 'map-pin' },
      { label: 'Duration', value: '6 months', icon: 'clock' },
      { label: 'Starting period', value: 'January–February 2027', icon: 'calendar' },
      { label: 'Work arrangement', value: 'Hybrid', icon: 'globe' }
    ],
    technologies: ['Java', 'Spring AI', 'Angular'],

    experience: [
      {
        area: 'Java & Spring Boot',
        icon: 'server',
        accent: '#5b9cff',
        rgb: '91,156,255',
        text: 'My banking platform is built with Java 25, Spring Boot 4 and Spring Cloud across seven microservices. Book Social Network adds Java, Spring Boot, Spring Security and Spring Data JPA.'
      },
      {
        area: 'Spring AI & MCP',
        icon: 'sparkles',
        accent: '#e879f9',
        rgb: '232,121,249',
        text: 'In the banking platform I developed an AI assistant with Spring AI and MCP servers, including a dedicated AI Chatbot microservice, to connect models to business services and data.'
      },
      {
        area: 'Angular',
        icon: 'monitor',
        accent: '#fb7185',
        rgb: '251,113,133',
        text: 'Book Social Network is a full-stack Java and Angular application with JWT authentication (RBAC/ABAC), PostgreSQL and Flyway, containerized with Docker and deployed to Kubernetes through a GitHub Actions CI/CD pipeline, with AWS infrastructure provisioned by Terraform.'
      },
      {
        area: 'Microservices & Hexagonal Architecture',
        icon: 'boxes',
        accent: '#a78bfa',
        rgb: '167,139,250',
        text: 'Seven Spring Boot services with Hexagonal Architecture and Domain-Driven Design: Apache Kafka (KRaft) event-driven communication, Saga compensating transactions, an @Idempotent AOP annotation, Resilience4j circuit breakers and Keycloak security.'
      },
      {
        area: 'PostgreSQL & REST APIs',
        icon: 'database',
        accent: '#2dd4bf',
        rgb: '45,212,191',
        text: 'PostgreSQL with a separate database per service and Flyway migrations in the banking platform; REST APIs documented with OpenAPI and Swagger; API work in both internships with NestJS (SILIAD) and Node.js/Express.js (Tasmim Web).'
      },
      {
        area: 'Testing & software quality',
        icon: 'flask',
        accent: '#f472b6',
        rgb: '244,114,182',
        text: 'JUnit 5 and Mockito for the banking platform, SonarQube integrated during my internship at Tasmim Web, and Testcontainers listed in my CV technical skills.'
      }
    ],

    contributionsIntro:
      'What follows are possibilities based on my current skills — not claims about the actual scope, architecture or expected deliverables of IA-28, which are not described in the available announcement.',
    contributions: [
      'Building or extending Spring Boot services and REST APIs that expose business data and operations to an AI assistant.',
      'Prototyping Spring AI assistant flows and MCP server integrations that connect AI models to business tools and data sources, building on my banking platform experience.',
      'Developing Angular interface components that let users interact with the assistant and its results.',
      'Structuring code with Hexagonal Architecture, DDD and automated tests with JUnit 5 and Mockito so it stays understandable and maintainable.',
      'Supporting containerized delivery with Docker and CI/CD pipelines as the project requires.',
      "Learning the purchasing (Achats) and on-call (Astreintes) processes from Sofrecom Maroc's team before proposing any workflow-specific automation — no assumptions on my side."
    ],

    fit: {
      intro:
        "An honest comparison between the IA-28 announcement and what I have already demonstrated, what is project-proven, and what I would need to learn on site. The announcement gives the subject title and technology stack only, so this analysis stays at that level.",
      rows: [
        {
          area: 'Java & Spring Boot',
          level: 'strong',
          label: 'Strong match',
          evidence: 'Java 25, Spring Boot 4 and Spring Cloud across seven microservices in the banking platform; Java, Spring Boot, Spring Security and Spring Data JPA in Book Social Network.'
        },
        {
          area: 'Spring AI & MCP',
          level: 'project',
          label: 'Project-proven',
          evidence: 'AI assistant built with Spring AI and MCP servers in the banking platform. This is project experience so far, not an enterprise production deployment.'
        },
        {
          area: 'Angular',
          level: 'project',
          label: 'Project-proven',
          evidence: 'Book Social Network is built with Angular on the front end. My internships used React and Next.js, so this is solid project experience rather than professional Angular experience yet.'
        },
        {
          area: 'Microservices & Hexagonal Architecture',
          level: 'project',
          label: 'Project-proven',
          evidence: 'Seven-service Spring Boot platform with Hexagonal Architecture, DDD, Kafka, Saga and circuit breakers. Sofrecom Maroc\'s actual architecture is not known to me.'
        },
        {
          area: 'PostgreSQL & REST APIs',
          level: 'strong',
          label: 'Strong match',
          evidence: 'PostgreSQL with a database per service and Flyway migrations, REST APIs with OpenAPI/Swagger, and API-focused work in both internships.'
        },
        {
          area: 'Testing & software quality',
          level: 'strong',
          label: 'Strong match',
          evidence: 'JUnit 5 and Mockito in the banking platform, SonarQube integrated at Tasmim Web, and Testcontainers listed in my CV technical skills.'
        },
        {
          area: 'Purchasing & on-call business domain',
          level: 'growing',
          label: 'To learn on site',
          evidence: "I have no previous experience with purchasing or on-call management systems, and the announcement does not describe these workflows. I would learn them from Sofrecom Maroc's team before proposing any automation."
        }
      ],
      developing: [
        'Enterprise AI assistant delivery inside existing information systems, with internal data and tooling — my Spring AI and MCP work is project-based so far.',
        'The purchasing (Achats) and on-call duty (Astreintes) business processes — no prior hands-on experience.',
        'Angular in a professional team setting — used in Book Social Network, while my internships focused on React/Next.js and backend development.',
        'DevOps beyond project-level deployments — Docker, Kubernetes and CI/CD are part of my projects and internships, not a dedicated production-ops role.'
      ],
      closing:
        'Overall: a solid foundation in Java and Spring Boot, REST APIs, PostgreSQL and software quality; hands-on project experience with Spring AI, MCP servers, Angular and microservices architecture; and an honest gap to close on purchasing and on-call processes. I would learn the business context first, then contribute where my engineering skills are strongest.'
    }
  }
};
